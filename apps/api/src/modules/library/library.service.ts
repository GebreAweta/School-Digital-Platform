import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import {
  CreateBookDto,
  UpdateBookDto,
  IssueBookDto,
  ReturnBookDto,
  BookQueryDto,
} from './dtos/library.dto';
import { BookCopyStatus, BorrowingStatus, Prisma } from '@edunexus/database';

@Injectable()
export class LibraryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async createBook(schoolId: string, dto: CreateBookDto, actorId: string) {
    const totalCopies = dto.totalCopies && dto.totalCopies > 0 ? dto.totalCopies : 1;

    const book = await this.prisma.book.create({
      data: {
        schoolId,
        title: dto.title,
        author: dto.author,
        category: dto.category,
        isbn: dto.isbn,
        publisher: dto.publisher,
        publicationYear: dto.publicationYear,
        callNumber: dto.callNumber,
        edition: dto.edition,
        totalCopies,
        availableCopies: totalCopies,
      },
    });

    // Auto-generate physical BookCopy entries with unique accession codes
    const copiesData: Prisma.BookCopyCreateManyInput[] = [];
    const prefix = schoolId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase();
    const shortBookId = book.id.slice(0, 6).toUpperCase();

    for (let i = 1; i <= totalCopies; i++) {
      copiesData.push({
        bookId: book.id,
        accessionNumber: `${prefix}-LIB-${shortBookId}-${String(i).padStart(3, '0')}`,
        status: BookCopyStatus.AVAILABLE,
        condition: 'NEW',
      });
    }

    await this.prisma.bookCopy.createMany({
      data: copiesData,
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'LIBRARY.BOOK_CREATED',
      resource: 'Book',
      resourceId: book.id,
      metadata: {
        title: book.title,
        author: book.author,
        totalCopies,
      },
    });

    return this.getBookById(schoolId, book.id);
  }

  async getBooks(schoolId: string, query: BookQueryDto) {
    const page = query.page && query.page > 0 ? query.page : 1;
    const limit = query.limit && query.limit > 0 ? query.limit : 20;
    const skip = (page - 1) * limit;

    const where: Prisma.BookWhereInput = {
      schoolId,
    };

    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { author: { contains: query.search, mode: 'insensitive' } },
        { isbn: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    if (query.category) {
      where.category = query.category;
    }

    if (query.availableOnly) {
      where.availableCopies = { gt: 0 };
    }

    const [items, total] = await Promise.all([
      this.prisma.book.findMany({
        where,
        skip,
        take: limit,
        orderBy: { title: 'asc' },
        include: {
          copies: {
            select: {
              id: true,
              accessionNumber: true,
              status: true,
              condition: true,
            },
          },
        },
      }),
      this.prisma.book.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getBookById(schoolId: string, id: string) {
    const book = await this.prisma.book.findFirst({
      where: { id, schoolId },
      include: {
        copies: {
          include: {
            borrowings: {
              where: { status: BorrowingStatus.ACTIVE },
              include: {
                student: {
                  select: {
                    id: true,
                    admissionNumber: true,
                    firstName: true,
                    fatherName: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found in this school.`);
    }

    return book;
  }

  async issueBook(schoolId: string, dto: IssueBookDto, actorId: string) {
    // 1. Validate student belongs to tenant
    const student = await this.prisma.studentProfile.findFirst({
      where: { id: dto.studentId },
      include: { user: true },
    });

    if (!student || student.user.schoolId !== schoolId) {
      throw new NotFoundException(`Student not found in this school tenant.`);
    }

    // 2. Validate copy exists, belongs to tenant, and is available
    const copy = await this.prisma.bookCopy.findFirst({
      where: { id: dto.copyId },
      include: { book: true },
    });

    if (!copy || copy.book.schoolId !== schoolId) {
      throw new NotFoundException(`Book copy not found in this school library.`);
    }

    if (copy.status !== BookCopyStatus.AVAILABLE) {
      throw new ConflictException(
        `Book copy ${copy.accessionNumber} is currently not available (Status: ${copy.status}).`,
      );
    }

    const dueDate = new Date(dto.dueDate);
    if (isNaN(dueDate.getTime()) || dueDate <= new Date()) {
      throw new BadRequestException('Due date must be a valid future date.');
    }

    // 3. Execute atomic borrowing transaction
    const [borrowing] = await this.prisma.$transaction([
      this.prisma.bookBorrowing.create({
        data: {
          copyId: copy.id,
          studentId: student.id,
          dueDate,
          remarks: dto.remarks,
          status: BorrowingStatus.ACTIVE,
          issuedByUserId: actorId,
        },
        include: {
          copy: {
            include: { book: true },
          },
          student: true,
        },
      }),
      this.prisma.bookCopy.update({
        where: { id: copy.id },
        data: { status: BookCopyStatus.BORROWED },
      }),
      this.prisma.book.update({
        where: { id: copy.bookId },
        data: { availableCopies: { decrement: 1 } },
      }),
    ]);

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'LIBRARY.BOOK_ISSUED',
      resource: 'BookBorrowing',
      resourceId: borrowing.id,
      metadata: {
        bookTitle: copy.book.title,
        accessionNumber: copy.accessionNumber,
        studentAdmission: student.admissionNumber,
        dueDate: dto.dueDate,
      },
    });

    return borrowing;
  }

  async returnBook(
    schoolId: string,
    borrowingId: string,
    dto: ReturnBookDto,
    actorId: string,
  ) {
    const borrowing = await this.prisma.bookBorrowing.findFirst({
      where: { id: borrowingId },
      include: {
        copy: {
          include: { book: true },
        },
        student: true,
      },
    });

    if (!borrowing || borrowing.copy.book.schoolId !== schoolId) {
      throw new NotFoundException(`Borrowing record not found in this school.`);
    }

    if (borrowing.status === BorrowingStatus.RETURNED) {
      throw new BadRequestException(`This book has already been returned.`);
    }

    const isDamaged = dto.condition?.toUpperCase() === 'DAMAGED';
    const newCopyStatus = isDamaged ? BookCopyStatus.DAMAGED : BookCopyStatus.AVAILABLE;

    const updates: Prisma.PrismaPromise<any>[] = [
      this.prisma.bookBorrowing.update({
        where: { id: borrowingId },
        data: {
          status: BorrowingStatus.RETURNED,
          returnedAt: new Date(),
          fineAmount: dto.fineAmount ? new Prisma.Decimal(dto.fineAmount) : new Prisma.Decimal(0),
          finePaid: dto.finePaid ?? false,
          returnedToUserId: actorId,
          remarks: dto.remarks ?? borrowing.remarks,
        },
      }),
      this.prisma.bookCopy.update({
        where: { id: borrowing.copyId },
        data: {
          status: newCopyStatus,
          condition: dto.condition ?? borrowing.copy.condition,
        },
      }),
    ];

    if (!isDamaged) {
      updates.push(
        this.prisma.book.update({
          where: { id: borrowing.copy.bookId },
          data: { availableCopies: { increment: 1 } },
        }),
      );
    }

    const [updatedBorrowing] = await this.prisma.$transaction(updates);

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'LIBRARY.BOOK_RETURNED',
      resource: 'BookBorrowing',
      resourceId: borrowingId,
      metadata: {
        accessionNumber: borrowing.copy.accessionNumber,
        condition: dto.condition,
        fineAmount: dto.fineAmount,
        finePaid: dto.finePaid,
      },
    });

    return updatedBorrowing;
  }

  async getStudentBorrowings(schoolId: string, studentId: string) {
    const student = await this.prisma.studentProfile.findFirst({
      where: { id: studentId },
      include: { user: true },
    });

    if (!student || student.user.schoolId !== schoolId) {
      throw new NotFoundException(`Student not found in this school.`);
    }

    return this.prisma.bookBorrowing.findMany({
      where: { studentId },
      include: {
        copy: {
          include: {
            book: {
              select: {
                id: true,
                title: true,
                author: true,
                category: true,
                callNumber: true,
              },
            },
          },
        },
      },
      orderBy: { borrowedAt: 'desc' },
    });
  }

  async getOverdueBorrowings(schoolId: string) {
    const now = new Date();

    return this.prisma.bookBorrowing.findMany({
      where: {
        status: BorrowingStatus.ACTIVE,
        dueDate: { lt: now },
        copy: {
          book: {
            schoolId,
          },
        },
      },
      include: {
        student: {
          select: {
            id: true,
            admissionNumber: true,
            firstName: true,
            fatherName: true,
            emergencyContactPhone: true,
          },
        },
        copy: {
          include: {
            book: {
              select: {
                id: true,
                title: true,
                author: true,
                callNumber: true,
              },
            },
          },
        },
      },
      orderBy: { dueDate: 'asc' },
    });
  }
}
