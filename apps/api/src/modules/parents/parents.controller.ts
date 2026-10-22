import {
  Controller,
  Get,
  Post,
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
import { ParentsService } from './parents.service';
import { CreateParentDto, LinkStudentDto, QueryParentsDto } from './dtos';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';
import { RoleType } from '@edunexus/shared';

@ApiTags('Parents')
@ApiBearerAuth()
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('parents')
export class ParentsController {
  constructor(private readonly parentsService: ParentsService) {}

  /**
   * GET /api/v1/parents
   * List parents in caller's school
   */
  @Get()
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL, RoleType.COUNSELOR)
  @ApiOperation({ summary: 'List registered parents in current school' })
  @ApiResponse({ status: 200, description: 'Paginated list of parents' })
  async findAll(
    @Query() query: QueryParentsDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.parentsService.findAll(query, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * POST /api/v1/parents
   * Create parent user profile and optionally link to student
   */
  @Post()
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create parent user credentials and profile' })
  @ApiResponse({ status: 201, description: 'Parent profile successfully created' })
  async create(
    @Body() dto: CreateParentDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.parentsService.create(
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
   * GET /api/v1/parents/my-children
   * Parent portal endpoint returning caller's verified children
   */
  @Get('my-children')
  @Roles(RoleType.PARENT)
  @ApiOperation({ summary: 'Parent portal: Retrieve verified children with enrollment and section info' })
  @ApiResponse({ status: 200, description: 'List of linked children for caller' })
  async getMyChildren(@CurrentUser() user: AuthenticatedUser) {
    return this.parentsService.getMyChildren({
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * POST /api/v1/parents/:parentId/link-student
   * Link existing parent to a student with custody permissions
   */
  @Post(':parentId/link-student')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Link parent to student with legal/financial custody permissions' })
  @ApiResponse({ status: 200, description: 'Student successfully linked to parent' })
  async linkStudent(
    @Param('parentId') parentId: string,
    @Body() dto: LinkStudentDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.parentsService.linkStudent(
      parentId,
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
}
