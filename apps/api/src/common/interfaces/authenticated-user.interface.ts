import { RoleType } from '@edunexus/shared';

export interface AuthenticatedUser {
  userId: string;
  sub: string;
  schoolId: string;
  roles: RoleType[];
  username?: string;
  email?: string;
  phoneNumber?: string;
  jti?: string;
}
