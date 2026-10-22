import { RoleType } from '@edunexus/shared';

export interface UserSummaryDto {
  id: string;
  username: string;
  email: string | null;
  phoneNumber: string | null;
  schoolId: string | null;
  roles: RoleType[];
  school: {
    id: string;
    name: string;
    code: string;
    type: string;
    region: string;
  } | null;
  isMfaEnabled: boolean;
  lastLoginAt: Date | null;
}

export interface LoginResponseDto {
  accessToken: string;
  refreshToken: string;
  user: UserSummaryDto;
}

export interface RefreshResponseDto {
  accessToken: string;
  refreshToken: string;
}
