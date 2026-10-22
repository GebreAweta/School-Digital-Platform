export const SECURITY_CONSTANTS = {
  ACCESS_TOKEN_EXPIRATION: '15m',
  REFRESH_TOKEN_DAYS: 7,
  ARGON2_OPTIONS: {
    type: 2, // argon2.argon2id
    memoryCost: 65536, // 64 MB
    timeCost: 3, // 3 iterations
    parallelism: 1, // 1 lane
  },
  SUPER_ADMIN_GLOBAL_TENANT: 'SUPER_ADMIN_GLOBAL',
} as const;

export const ROLES_KEY = 'roles';
export const IS_PUBLIC_KEY = 'isPublic';
export const OWNERSHIP_CHECK_KEY = 'ownershipCheck';
