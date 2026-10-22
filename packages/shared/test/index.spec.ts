import { describe, it, expect } from 'vitest';
import * as sharedExports from '../src/index.js';

describe('Shared Package Entrypoint Exports', () => {
  it('correctly re-exports calendar and roles modules from root', () => {
    expect(sharedExports.isEthiopianLeapYear).toBeDefined();
    expect(sharedExports.ethiopianToGregorian).toBeDefined();
    expect(sharedExports.gregorianToEthiopian).toBeDefined();
    expect(sharedExports.formatEthiopianDate).toBeDefined();
    expect(sharedExports.RoleType).toBeDefined();
    expect(sharedExports.AcademicStream).toBeDefined();
  });
});
