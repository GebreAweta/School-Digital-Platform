import { describe, it, expect, beforeEach } from 'vitest';
import { BadRequestException } from '@nestjs/common';
import { PasswordHasherService } from '../src/modules/auth/services/password-hasher.service';
import * as argon2 from 'argon2';

describe('PasswordHasherService', () => {
  let service: PasswordHasherService;

  beforeEach(() => {
    service = new PasswordHasherService();
  });

  it('should hash password using Argon2id format ($argon2id$)', async () => {
    const plain = 'StrongPass123!';
    const hash = await service.hash(plain);

    expect(hash).toBeDefined();
    expect(hash.startsWith('$argon2id$')).toBe(true);
  });

  it('should verify matching password correctly', async () => {
    const plain = 'EthiopianEducation2026!';
    const hash = await service.hash(plain);

    const isMatch = await service.verify(hash, plain);
    expect(isMatch).toBe(true);

    const isWrong = await service.verify(hash, 'WrongPassword123');
    expect(isWrong).toBe(false);
  });

  it('should reject passwords shorter than 8 characters', async () => {
    await expect(service.hash('short')).rejects.toThrow(BadRequestException);
  });

  it('should reject empty passwords', async () => {
    await expect(service.hash('')).rejects.toThrow(BadRequestException);
  });

  it('should explicitly disallow and throw on bcrypt hashes ($2a$, $2b$, $2y$)', async () => {
    const bcryptHash = '$2b$12$e8kZ1qX7v1.V6Y8d1J5pMeW1f7pX7qV6wY8d1J5pMeW1f7pX7qV6w';

    await expect(service.verify(bcryptHash, 'password')).rejects.toThrow(
      /Bcrypt password hashes are strictly prohibited/,
    );
  });

  it('should explicitly disallow plaintext or non-Argon2 hashes', async () => {
    const plaintextHash = 'plainTextSecret123';

    await expect(service.verify(plaintextHash, 'plainTextSecret123')).rejects.toThrow(
      /Plaintext and non-Argon2 formats are strictly prohibited/,
    );
  });
});
