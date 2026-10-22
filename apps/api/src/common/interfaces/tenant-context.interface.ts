import { RoleType } from '@edunexus/shared';

export interface TenantContext {
  schoolId: string;
  userId?: string;
  roles?: RoleType[];
}
