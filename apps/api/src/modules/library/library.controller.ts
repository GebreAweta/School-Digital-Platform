import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { LibraryService } from './library.service';
import {
  CreateBookDto,
  IssueBookDto,
  ReturnBookDto,
  BookQueryDto,
} from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('Library Management')
@ApiBearerAuth('JWT-auth')
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('library')
export class LibraryController {
  constructor(private readonly libraryService: LibraryService) {}

  @Post('books')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.LIBRARIAN,
  )
  @ApiOperation({ summary: 'Register a new catalog book with auto-generated physical copies' })
  @ApiResponse({ status: 201, description: 'Book and copies registered' })
  async createBook(
    @Body() dto: CreateBookDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.libraryService.createBook(user.schoolId!, dto, user.userId);
  }

  @Get('books')
  @ApiOperation({ summary: 'Search and browse school library catalog' })
  @ApiResponse({ status: 200, description: 'Paginated list of books' })
  async getBooks(
    @Query() query: BookQueryDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.libraryService.getBooks(user.schoolId!, query);
  }

  @Get('books/:id')
  @ApiOperation({ summary: 'Get detailed book metadata with copy availability' })
  @ApiResponse({ status: 200, description: 'Book details with copies' })
  async getBookById(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.libraryService.getBookById(user.schoolId!, id);
  }

  @Post('borrowings/issue')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.LIBRARIAN,
  )
  @ApiOperation({ summary: 'Issue a book copy to a student' })
  @ApiResponse({ status: 201, description: 'Book copy issued' })
  async issueBook(
    @Body() dto: IssueBookDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.libraryService.issueBook(user.schoolId!, dto, user.userId);
  }

  @Post('borrowings/:id/return')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.LIBRARIAN,
  )
  @ApiOperation({ summary: 'Check in a returned book copy and settle any damage/overdue fines' })
  @ApiResponse({ status: 200, description: 'Book checked in' })
  async returnBook(
    @Param('id', ParseUUIDPipe) borrowingId: string,
    @Body() dto: ReturnBookDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.libraryService.returnBook(user.schoolId!, borrowingId, dto, user.userId);
  }

  @Get('students/:studentId/borrowings')
  @ApiOperation({ summary: 'Retrieve borrowing history and active books for a student' })
  @ApiResponse({ status: 200, description: 'Student book borrowings' })
  async getStudentBorrowings(
    @Param('studentId', ParseUUIDPipe) studentId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.libraryService.getStudentBorrowings(user.schoolId!, studentId);
  }

  @Get('borrowings/overdue')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
    RoleType.LIBRARIAN,
  )
  @ApiOperation({ summary: 'List all currently overdue borrowings across the school' })
  @ApiResponse({ status: 200, description: 'List of overdue borrowings' })
  async getOverdueBorrowings(@CurrentUser() user: AuthenticatedUser) {
    return this.libraryService.getOverdueBorrowings(user.schoolId!);
  }
}
