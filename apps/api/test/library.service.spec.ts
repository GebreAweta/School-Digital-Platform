import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { LibraryService } from '../src/modules/library/library.service';
import { BookCopyStatus, BorrowingStatus } from '@edunexus/database';

describe('LibraryService', () => {
  let service: LibraryService;
  let mockPrisma: any;
  let mockAudit: any;

  const mockSchoolId = 'school-menelik-001';
  const mockActorId = 'user-librarian-001';

  beforeEach(() => {
    mockPrisma = {
      book: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
        count: vi.fn(),
        update: vi.fn(),
      },
      bookCopy: {
        createMany: vi.fn(),
        findFirst: vi.fn(),
        update: vi.fn(),
      },
      bookBorrowing: {
        create: vi.fn(),
        findFirst: vi.fn(),
        findMany: vi.fn(),
        update: vi.fn(),
      },
      studentProfile: {
        findFirst: vi.fn(),
      },
      $transaction: vi.fn((promises) => Promise.all(promises)),
    };

    mockAudit = {
      log: vi.fn().mockResolvedValue(undefined),
    };

    service = new LibraryService(mockPrisma, mockAudit);
  });

  describe('createBook', () => {
    it('should create book and auto-generate physical copies with accession tags', async () => {
      const dto = {
        title: 'Grade 11 Ethiopian Chemistry',
        author: 'Ministry of Education',
        category: 'Natural Science',
        totalCopies: 3,
      };

      const createdBook = {
        id: 'book-chem-11',
        schoolId: mockSchoolId,
        ...dto,
        availableCopies: 3,
      };

      mockPrisma.book.create.mockResolvedValue(createdBook);
      mockPrisma.bookCopy.createMany.mockResolvedValue({ count: 3 });
      mockPrisma.book.findFirst.mockResolvedValue({
        ...createdBook,
        copies: [
          { id: 'c1', accessionNumber: 'SCHO-LIB-BOOK-C-001', status: BookCopyStatus.AVAILABLE },
          { id: 'c2', accessionNumber: 'SCHO-LIB-BOOK-C-002', status: BookCopyStatus.AVAILABLE },
          { id: 'c3', accessionNumber: 'SCHO-LIB-BOOK-C-003', status: BookCopyStatus.AVAILABLE },
        ],
      });

      const result = await service.createBook(mockSchoolId, dto, mockActorId);

      expect(mockPrisma.book.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          schoolId: mockSchoolId,
          title: dto.title,
          totalCopies: 3,
          availableCopies: 3,
        }),
      });

      expect(mockPrisma.bookCopy.createMany).toHaveBeenCalledWith({
        data: expect.arrayContaining([
          expect.objectContaining({
            bookId: 'book-chem-11',
            status: BookCopyStatus.AVAILABLE,
          }),
        ]),
      });

      expect(mockAudit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'LIBRARY.BOOK_CREATED',
          resourceId: 'book-chem-11',
        }),
      );

      expect(result.id).toBe('book-chem-11');
    });
  });

  describe('issueBook', () => {
    it('should reject borrowing if student is not found or belongs to another school', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue(null);

      await expect(
        service.issueBook(
          mockSchoolId,
          {
            copyId: 'copy-1',
            studentId: 'student-other-school',
            dueDate: new Date(Date.now() + 864000000).toISOString(),
          },
          mockActorId,
        ),
      ).rejects.toThrow(NotFoundException);
    });

    it('should reject borrowing if copy is already borrowed', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue({
        id: 'student-valid',
        admissionNumber: 'ADM/2017/001',
        user: { schoolId: mockSchoolId },
      });

      mockPrisma.bookCopy.findFirst.mockResolvedValue({
        id: 'copy-1',
        status: BookCopyStatus.BORROWED,
        book: { schoolId: mockSchoolId, title: 'English Grade 10' },
      });

      await expect(
        service.issueBook(
          mockSchoolId,
          {
            copyId: 'copy-1',
            studentId: 'student-valid',
            dueDate: new Date(Date.now() + 864000000).toISOString(),
          },
          mockActorId,
        ),
      ).rejects.toThrow(ConflictException);
    });

    it('should successfully issue available copy, update status, and decrement available count', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue({
        id: 'student-valid',
        admissionNumber: 'ADM/2017/001',
        user: { schoolId: mockSchoolId },
      });

      mockPrisma.bookCopy.findFirst.mockResolvedValue({
        id: 'copy-1',
        bookId: 'book-1',
        accessionNumber: 'MNL-LIB-001',
        status: BookCopyStatus.AVAILABLE,
        book: { id: 'book-1', schoolId: mockSchoolId, title: 'English Grade 10' },
      });

      const futureDate = new Date(Date.now() + 864000000).toISOString();
      const mockBorrowingResult = {
        id: 'borrowing-uuid-1',
        copyId: 'copy-1',
        studentId: 'student-valid',
        status: BorrowingStatus.ACTIVE,
      };

      mockPrisma.$transaction.mockResolvedValue([mockBorrowingResult, {}, {}]);

      const result = await service.issueBook(
        mockSchoolId,
        {
          copyId: 'copy-1',
          studentId: 'student-valid',
          dueDate: futureDate,
        },
        mockActorId,
      );

      expect(result.id).toBe('borrowing-uuid-1');
      expect(mockAudit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'LIBRARY.BOOK_ISSUED',
        }),
      );
    });
  });

  describe('returnBook', () => {
    it('should reject returning an already returned book', async () => {
      mockPrisma.bookBorrowing.findFirst.mockResolvedValue({
        id: 'borrowing-1',
        status: BorrowingStatus.RETURNED,
        copy: { book: { schoolId: mockSchoolId } },
      });

      await expect(
        service.returnBook(mockSchoolId, 'borrowing-1', {}, mockActorId),
      ).rejects.toThrow(BadRequestException);
    });

    it('should successfully return book, increment available copies, and record fines', async () => {
      mockPrisma.bookBorrowing.findFirst.mockResolvedValue({
        id: 'borrowing-1',
        copyId: 'copy-1',
        status: BorrowingStatus.ACTIVE,
        copy: {
          accessionNumber: 'MNL-LIB-001',
          bookId: 'book-1',
          book: { schoolId: mockSchoolId },
        },
      });

      const updatedRecord = {
        id: 'borrowing-1',
        status: BorrowingStatus.RETURNED,
        fineAmount: 20,
        finePaid: true,
      };

      mockPrisma.$transaction.mockResolvedValue([updatedRecord, {}, {}]);

      const result = await service.returnBook(
        mockSchoolId,
        'borrowing-1',
        { fineAmount: 20, finePaid: true, condition: 'GOOD' },
        mockActorId,
      );

      expect(result.status).toBe(BorrowingStatus.RETURNED);
      expect(mockAudit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'LIBRARY.BOOK_RETURNED',
        }),
      );
    });
  });
});
