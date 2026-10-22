import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NotFoundException, ConflictException } from '@nestjs/common';
import { TransportService } from '../src/modules/transport/transport.service';
import { VehicleStatus } from '@edunexus/database';

describe('TransportService', () => {
  let service: TransportService;
  let mockPrisma: any;
  let mockAudit: any;

  const mockSchoolId = 'school-menelik-001';
  const mockActorId = 'user-transport-mgr-001';

  beforeEach(() => {
    mockPrisma = {
      vehicle: {
        findUnique: vi.fn(),
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
      },
      driver: {
        findUnique: vi.fn(),
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
      },
      busRoute: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
      },
      studentProfile: {
        findFirst: vi.fn(),
      },
      studentBusAssignment: {
        count: vi.fn(),
        findUnique: vi.fn(),
        upsert: vi.fn(),
        findMany: vi.fn(),
      },
    };

    mockAudit = {
      log: vi.fn().mockResolvedValue(undefined),
    };

    service = new TransportService(mockPrisma, mockAudit);
  });

  describe('createVehicle', () => {
    it('should reject duplicate plate number', async () => {
      mockPrisma.vehicle.findUnique.mockResolvedValue({ id: 'veh-existing' });

      await expect(
        service.createVehicle(
          mockSchoolId,
          {
            plateNumber: '3-AA-A12345',
            model: 'Toyota Coaster',
            capacity: 30,
          },
          mockActorId,
        ),
      ).rejects.toThrow(ConflictException);
    });

    it('should successfully create vehicle and record audit log', async () => {
      mockPrisma.vehicle.findUnique.mockResolvedValue(null);
      mockPrisma.vehicle.create.mockResolvedValue({
        id: 'veh-new',
        schoolId: mockSchoolId,
        plateNumber: '3-AA-A12345',
        model: 'Toyota Coaster',
        capacity: 30,
        status: VehicleStatus.ACTIVE,
      });

      const result = await service.createVehicle(
        mockSchoolId,
        {
          plateNumber: '3-AA-A12345',
          model: 'Toyota Coaster',
          capacity: 30,
        },
        mockActorId,
      );

      expect(result.id).toBe('veh-new');
      expect(mockAudit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'TRANSPORT.VEHICLE_CREATED',
          resourceId: 'veh-new',
        }),
      );
    });
  });

  describe('assignStudentToBus', () => {
    it('should reject assignment if student does not belong to school', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue(null);

      await expect(
        service.assignStudentToBus(
          mockSchoolId,
          {
            studentId: 'student-other',
            routeId: 'route-1',
            pickupPoint: 'Bole',
            academicYearId: 'ay-2017',
          },
          mockActorId,
        ),
      ).rejects.toThrow(NotFoundException);
    });

    it('should reject assignment if bus vehicle is at maximum capacity', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue({
        id: 'student-1',
        admissionNumber: 'ADM/2017/005',
        user: { schoolId: mockSchoolId },
      });

      mockPrisma.busRoute.findFirst.mockResolvedValue({
        id: 'route-1',
        routeName: 'Route 1',
        vehicle: { id: 'veh-1', plateNumber: '3-AA-123', capacity: 25 },
      });

      mockPrisma.studentBusAssignment.count.mockResolvedValue(25); // At capacity!

      await expect(
        service.assignStudentToBus(
          mockSchoolId,
          {
            studentId: 'student-1',
            routeId: 'route-1',
            pickupPoint: 'Bole',
            academicYearId: 'ay-2017',
          },
          mockActorId,
        ),
      ).rejects.toThrow(ConflictException);
    });

    it('should successfully assign student when capacity is available', async () => {
      mockPrisma.studentProfile.findFirst.mockResolvedValue({
        id: 'student-1',
        admissionNumber: 'ADM/2017/005',
        user: { schoolId: mockSchoolId },
      });

      mockPrisma.busRoute.findFirst.mockResolvedValue({
        id: 'route-1',
        routeName: 'Route 1',
        vehicle: { id: 'veh-1', plateNumber: '3-AA-123', capacity: 30 },
      });

      mockPrisma.studentBusAssignment.count.mockResolvedValue(10);
      mockPrisma.studentBusAssignment.findUnique.mockResolvedValue(null);
      mockPrisma.studentBusAssignment.upsert.mockResolvedValue({
        id: 'assignment-1',
        studentId: 'student-1',
        routeId: 'route-1',
        pickupPoint: 'Bole',
        isActive: true,
      });

      const result = await service.assignStudentToBus(
        mockSchoolId,
        {
          studentId: 'student-1',
          routeId: 'route-1',
          pickupPoint: 'Bole',
          academicYearId: 'ay-2017',
        },
        mockActorId,
      );

      expect(result.id).toBe('assignment-1');
      expect(mockAudit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'TRANSPORT.STUDENT_ASSIGNED',
        }),
      );
    });
  });
});
