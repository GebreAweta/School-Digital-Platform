import { describe, it, expect, vi, beforeEach } from 'vitest';
import { HealthController } from '../src/modules/health/health.controller';

describe('HealthController', () => {
  let controller: HealthController;
  let mockHealth: any;
  let mockMemory: any;
  let mockPrisma: any;

  beforeEach(() => {
    mockHealth = {
      check: vi.fn((indicators: any[]) => Promise.all(indicators.map((fn) => fn()))),
    };
    mockMemory = {
      checkHeap: vi.fn().mockReturnValue({ memory_heap: { status: 'up' } }),
      checkRSS: vi.fn().mockReturnValue({ memory_rss: { status: 'up' } }),
    };
    mockPrisma = {
      $queryRaw: vi.fn().mockResolvedValue([{ 1: 1 }]),
    };

    controller = new HealthController(mockHealth, mockMemory, mockPrisma);
  });

  it('getHealth should return status ok with uptime and timestamp', () => {
    const res = controller.getHealth();
    expect(res.status).toBe('ok');
    expect(res.timestamp).toBeDefined();
    expect(typeof res.uptime).toBe('number');
  });

  it('getReady should execute database and memory indicators', async () => {
    const res = await controller.getReady();
    expect(mockHealth.check).toHaveBeenCalled();
    expect(res).toBeDefined();
  });
});
