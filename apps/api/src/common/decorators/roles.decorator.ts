import { SetMetadata } from '@nestjs/common';
import { RoleType } from '@edunexus/shared';
import { ROLES_KEY } from '../constants/security.constants';

export const Roles = (...roles: RoleType[]) => SetMetadata(ROLES_KEY, roles);
