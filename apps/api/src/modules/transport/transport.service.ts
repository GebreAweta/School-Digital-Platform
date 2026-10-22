import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import {
  CreateVehicleDto,
  CreateDriverDto,
  CreateBusRouteDto,
  AssignStudentBusDto,
} from './dtos/transport.dto';
import { Prisma } from '@edunexus/database';

@Injectable()
export class TransportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async createVehicle(schoolId: string, dto: CreateVehicleDto, actorId: string) {
    const existing = await this.prisma.vehicle.findUnique({
      where: { plateNumber: dto.plateNumber },
    });

    if (existing) {
      throw new ConflictException(
        `Vehicle with plate number ${dto.plateNumber} already exists.`,
      );
    }

    const vehicle = await this.prisma.vehicle.create({
      data: {
        schoolId,
        plateNumber: dto.plateNumber,
        model: dto.model,
        capacity: dto.capacity,
        status: dto.status,
      },
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'TRANSPORT.VEHICLE_CREATED',
      resource: 'Vehicle',
      resourceId: vehicle.id,
      metadata: { plateNumber: vehicle.plateNumber, capacity: vehicle.capacity },
    });

    return vehicle;
  }

  async getVehicles(schoolId: string) {
    return this.prisma.vehicle.findMany({
      where: { schoolId },
      orderBy: { plateNumber: 'asc' },
      include: {
        routes: {
          select: {
            id: true,
            routeName: true,
          },
        },
      },
    });
  }

  async createDriver(schoolId: string, dto: CreateDriverDto, actorId: string) {
    const existing = await this.prisma.driver.findUnique({
      where: { licenseNumber: dto.licenseNumber },
    });

    if (existing) {
      throw new ConflictException(
        `Driver with license ${dto.licenseNumber} is already registered.`,
      );
    }

    const driver = await this.prisma.driver.create({
      data: {
        schoolId,
        fullName: dto.fullName,
        phone: dto.phone,
        licenseNumber: dto.licenseNumber,
        userId: dto.userId,
      },
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'TRANSPORT.DRIVER_CREATED',
      resource: 'Driver',
      resourceId: driver.id,
      metadata: { fullName: driver.fullName, phone: driver.phone },
    });

    return driver;
  }

  async getDrivers(schoolId: string) {
    return this.prisma.driver.findMany({
      where: { schoolId },
      orderBy: { fullName: 'asc' },
      include: {
        routes: {
          select: {
            id: true,
            routeName: true,
          },
        },
      },
    });
  }

  async createRoute(schoolId: string, dto: CreateBusRouteDto, actorId: string) {
    if (dto.vehicleId) {
      const vehicle = await this.prisma.vehicle.findFirst({
        where: { id: dto.vehicleId, schoolId },
      });
      if (!vehicle) {
        throw new NotFoundException('Assigned vehicle not found in this school.');
      }
    }

    if (dto.driverId) {
      const driver = await this.prisma.driver.findFirst({
        where: { id: dto.driverId, schoolId },
      });
      if (!driver) {
        throw new NotFoundException('Assigned driver not found in this school.');
      }
    }

    const route = await this.prisma.busRoute.create({
      data: {
        schoolId,
        routeName: dto.routeName,
        description: dto.description,
        pickupPoints: dto.pickupPoints,
        vehicleId: dto.vehicleId,
        driverId: dto.driverId,
      },
      include: {
        vehicle: true,
        driver: true,
      },
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'TRANSPORT.ROUTE_CREATED',
      resource: 'BusRoute',
      resourceId: route.id,
      metadata: { routeName: route.routeName, pickupPoints: route.pickupPoints },
    });

    return route;
  }

  async getRoutes(schoolId: string) {
    return this.prisma.busRoute.findMany({
      where: { schoolId },
      orderBy: { routeName: 'asc' },
      include: {
        vehicle: true,
        driver: true,
        _count: {
          select: { studentAssignments: { where: { isActive: true } } },
        },
      },
    });
  }

  async assignStudentToBus(
    schoolId: string,
    dto: AssignStudentBusDto,
    actorId: string,
  ) {
    const student = await this.prisma.studentProfile.findFirst({
      where: { id: dto.studentId },
      include: { user: true },
    });

    if (!student || student.user.schoolId !== schoolId) {
      throw new NotFoundException('Student not found in this school tenant.');
    }

    const route = await this.prisma.busRoute.findFirst({
      where: { id: dto.routeId, schoolId },
      include: { vehicle: true },
    });

    if (!route) {
      throw new NotFoundException('Bus route not found in this school.');
    }

    // Check capacity
    if (route.vehicle) {
      const currentEnrolled = await this.prisma.studentBusAssignment.count({
        where: { routeId: route.id, isActive: true },
      });
      if (currentEnrolled >= route.vehicle.capacity) {
        throw new ConflictException(
          `Vehicle ${route.vehicle.plateNumber} is at maximum capacity (${route.vehicle.capacity} seats).`,
        );
      }
    }

    const existingAssignment = await this.prisma.studentBusAssignment.findUnique({
      where: {
        studentId_academicYearId: {
          studentId: dto.studentId,
          academicYearId: dto.academicYearId,
        },
      },
    });

    if (existingAssignment && existingAssignment.isActive) {
      throw new ConflictException(
        'Student already has an active bus assignment for this academic year.',
      );
    }

    const assignment = await this.prisma.studentBusAssignment.upsert({
      where: {
        studentId_academicYearId: {
          studentId: dto.studentId,
          academicYearId: dto.academicYearId,
        },
      },
      create: {
        studentId: dto.studentId,
        routeId: dto.routeId,
        pickupPoint: dto.pickupPoint,
        feeAmount: dto.feeAmount ? new Prisma.Decimal(dto.feeAmount) : null,
        academicYearId: dto.academicYearId,
        isActive: true,
      },
      update: {
        routeId: dto.routeId,
        pickupPoint: dto.pickupPoint,
        feeAmount: dto.feeAmount ? new Prisma.Decimal(dto.feeAmount) : null,
        isActive: true,
      },
      include: {
        student: true,
        route: true,
      },
    });

    await this.auditService.log({
      schoolId,
      actorId,
      action: 'TRANSPORT.STUDENT_ASSIGNED',
      resource: 'StudentBusAssignment',
      resourceId: assignment.id,
      metadata: {
        studentAdmission: student.admissionNumber,
        routeName: route.routeName,
        pickupPoint: dto.pickupPoint,
      },
    });

    return assignment;
  }

  async getRouteStudents(schoolId: string, routeId: string) {
    const route = await this.prisma.busRoute.findFirst({
      where: { id: routeId, schoolId },
    });

    if (!route) {
      throw new NotFoundException('Bus route not found in this school.');
    }

    return this.prisma.studentBusAssignment.findMany({
      where: { routeId, isActive: true },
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
      },
      orderBy: { pickupPoint: 'asc' },
    });
  }
}
