import { Injectable, BadRequestException } from '@nestjs/common';
import * as argon2 from 'argon2';

@Injectable()
export class PasswordHasherService {
  // EduNexus Ethiopia Security Baseline: Argon2id with 64MB memory, 3 iterations, 1 parallelism
  private readonly argon2Options: argon2.Options = {
    type: argon2.argon2id,
    memoryCost: 65536, // 64 MB
    timeCost: 3,       // 3 passes
    parallelism: 1,    // 1 lane
  };

  /**
   * Hashes a plaintext password using Argon2id.
   * Disallows empty or weak passwords.
   */
  async hash(password: string): Promise<string> {
    if (!password || typeof password !== 'string') {
      throw new BadRequestException('Password cannot be empty');
    }

    if (password.length < 8) {
      throw new BadRequestException('Password must be at least 8 characters long');
    }

    return argon2.hash(password, this.argon2Options);
  }

  /**
   * Verifies a plaintext password against a stored hash.
   * Explicitly disallows bcrypt hashes and plaintext.
   */
  async verify(hash: string, plain: string): Promise<boolean> {
    if (!hash || !plain) {
      return false;
    }

    // Explicitly disallow bcrypt hashes ($2a$, $2b$, $2y$)
    if (hash.startsWith('$2a$') || hash.startsWith('$2b$') || hash.startsWith('$2y$')) {
      throw new BadRequestException(
        'Bcrypt password hashes are strictly prohibited in EduNexus Ethiopia. Migration to Argon2id is required.',
      );
    }

    // Explicitly disallow plaintext or non-Argon2 algorithms
    if (!hash.startsWith('$argon2')) {
      throw new BadRequestException(
        'Insecure password hash format detected. Plaintext and non-Argon2 formats are strictly prohibited.',
      );
    }

    try {
      return await argon2.verify(hash, plain);
    } catch {
      return false;
    }
  }
}
