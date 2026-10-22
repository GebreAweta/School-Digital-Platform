import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { TransportService } from './transport.service';
import {
  CreateVehicleDto,
  CreateDriverDto,
  CreateBusRouteDto,
  AssignStudentBusDto,
} from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('Transport Management')
@ApiBearerAuth('JWT-auth')
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('transport')
export class TransportController {
  constructor(private readonly transportService: TransportService) {}

  @Post('vehicles')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.TRANSPORT_MANAGER)
  @ApiOperation({ summary: 'Register a school bus or vehicle' })
  @ApiResponse({ status: 201, description: 'Vehicle registered' })
  async createVehicle(
    @Body() dto: CreateVehicleDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.transportService.createVehicle(user.schoolId!, dto, user.userId);
  }

  @Get('vehicles')
  @ApiOperation({ summary: 'List all vehicles in the fleet' })
  @ApiResponse({ status: 200, description: 'List of vehicles' })
  async getVehicles(@CurrentUser() user: AuthenticatedUser) {
    return this.transportService.getVehicles(user.schoolId!);
  }

  @Post('drivers')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.TRANSPORT_MANAGER)
  @ApiOperation({ summary: 'Register a certified bus driver' })
  @ApiResponse({ status: 201, description: 'Driver registered' })
  async createDriver(
    @Body() dto: CreateDriverDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.transportService.createDriver(user.schoolId!, dto, user.userId);
  }

  @Get('drivers')
  @ApiOperation({ summary: 'List all school bus drivers' })
  @ApiResponse({ status: 200, description: 'List of drivers' })
  async getDrivers(@CurrentUser() user: AuthenticatedUser) {
    return this.transportService.getDrivers(user.schoolId!);
  }

  @Post('routes')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.TRANSPORT_MANAGER)
  @ApiOperation({ summary: 'Create a bus route with designated pickup stations' })
  @ApiResponse({ status: 201, description: 'Route created' })
  async createRoute(
    @Body() dto: CreateBusRouteDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.transportService.createRoute(user.schoolId!, dto, user.userId);
  }

  @Get('routes')
  @ApiOperation({ summary: 'List all bus routes with active passenger counts' })
  @ApiResponse({ status: 200, description: 'List of routes' })
  async getRoutes(@CurrentUser() user: AuthenticatedUser) {
    return this.transportService.getRoutes(user.schoolId!);
  }

  @Post('assignments')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.TRANSPORT_MANAGER)
  @ApiOperation({ summary: 'Assign a student to a bus route and pickup stop' })
  @ApiResponse({ status: 201, description: 'Student assigned' })
  async assignStudent(
    @Body() dto: AssignStudentBusDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.transportService.assignStudentToBus(user.schoolId!, dto, user.userId);
  }

  @Get('routes/:id/students')
  @ApiOperation({ summary: 'Get list of students assigned to a specific bus route' })
  @ApiResponse({ status: 200, description: 'Student passenger list' })
  async getRouteStudents(
    @Param('id', ParseUUIDPipe) routeId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.transportService.getRouteStudents(user.schoolId!, routeId);
  }
}
