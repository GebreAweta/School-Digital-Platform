import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  Req,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import {
  CreateUserDto,
  UpdateUserDto,
  AssignRolesDto,
  QueryUsersDto,
} from './dtos';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';
import { RoleType } from '@edunexus/shared';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * GET /api/v1/users
   * List users in current school (filter by role, search query, pagination)
   */
  @Get()
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL, RoleType.HR_MANAGER)
  @ApiOperation({ summary: 'List users in current school tenant with role filtering and pagination' })
  @ApiResponse({ status: 200, description: 'Paginated user list' })
  async findAll(
    @Query() query: QueryUsersDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.usersService.findAll(query, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * POST /api/v1/users
   * Create staff/user account with role assignments (SUPER_ADMIN, SCHOOL_ADMIN)
   */
  @Post()
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create user account with initial role assignments (SUPER_ADMIN, SCHOOL_ADMIN)' })
  @ApiResponse({ status: 201, description: 'User successfully created' })
  async create(
    @Body() dto: CreateUserDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.usersService.create(
      dto,
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      ip,
      userAgent,
    );
  }

  /**
   * GET /api/v1/users/:id
   * Get single user profile with roles (guarantee zero passwordHash exposure)
   */
  @Get(':id')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL, RoleType.HR_MANAGER)
  @ApiOperation({ summary: 'Get single user profile by ID (zero passwordHash exposure)' })
  @ApiResponse({ status: 200, description: 'User profile details' })
  async findById(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.usersService.findById(id, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * PATCH /api/v1/users/:id
   * Update user info or active status (SUPER_ADMIN, SCHOOL_ADMIN)
   */
  @Patch(':id')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN)
  @ApiOperation({ summary: 'Update user profile, status, or reset password (SUPER_ADMIN, SCHOOL_ADMIN)' })
  @ApiResponse({ status: 200, description: 'User profile successfully updated' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.usersService.update(
      id,
      dto,
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      ip,
      userAgent,
    );
  }

  /**
   * POST /api/v1/users/:id/roles
   * Assign or remove user roles (SUPER_ADMIN, SCHOOL_ADMIN)
   */
  @Post(':id/roles')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Assign or replace user roles (SUPER_ADMIN, SCHOOL_ADMIN)' })
  @ApiResponse({ status: 200, description: 'User roles updated' })
  async assignRoles(
    @Param('id') id: string,
    @Body() dto: AssignRolesDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.usersService.assignRoles(
      id,
      dto,
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      ip,
      userAgent,
    );
  }

  /**
   * DELETE /api/v1/users/:id
   * Soft delete user account (SUPER_ADMIN, SCHOOL_ADMIN)
   */
  @Delete(':id')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Soft delete user account and revoke active sessions (SUPER_ADMIN, SCHOOL_ADMIN)' })
  @ApiResponse({ status: 200, description: 'User successfully soft-deleted' })
  async softDelete(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.usersService.softDelete(
      id,
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      ip,
      userAgent,
    );
  }
}
