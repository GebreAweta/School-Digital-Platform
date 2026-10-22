import { Controller, Get } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator';
import {
  HealthCheck,
  HealthCheckService,
  MemoryHealthIndicator,
  HealthCheckError,
} from '@nestjs/terminus';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';

/**
 * Health & Readiness Controller providing Kubernetes/Docker liveness and readiness probes.
 * Accessible at root level: /health and /ready
 */
@ApiTags('Health')
@Public()
@Controller()
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly memory: MemoryHealthIndicator,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Liveness probe (GET /health).
   * Informs orchestration platforms if the Node process is running.
   */
  @Get('health')
  @ApiOperation({ summary: 'Liveness probe' })
  @ApiResponse({ status: 200, description: 'Application is running' })
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }

  /**
   * Readiness probe (GET /ready).
   * Validates database connectivity and memory thresholds before routing incoming traffic.
   */
  @Get('ready')
  @HealthCheck()
  @ApiOperation({ summary: 'Readiness probe' })
  @ApiResponse({ status: 200, description: 'Application is healthy and ready' })
  @ApiResponse({ status: 503, description: 'Application is not ready' })
  getReady() {
    return this.health.check([
      // PostgreSQL Database Connectivity Check
      async () => {
        try {
          await this.prisma.$queryRaw`SELECT 1`;
          return {
            database: {
              status: 'up',
            },
          };
        } catch (error: any) {
          throw new HealthCheckError('Database connection check failed', {
            database: {
              status: 'down',
              message: error?.message || 'Database unreachable',
            },
          });
        }
      },
      // Memory heap check (300 MB threshold)
      () => this.memory.checkHeap('memory_heap', 300 * 1024 * 1024),
      // Memory RSS check (500 MB threshold)
      () => this.memory.checkRSS('memory_rss', 500 * 1024 * 1024),
    ]);
  }
}
