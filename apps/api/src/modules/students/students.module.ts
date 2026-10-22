import { Module } from '@nestjs/common';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';
import { AuthModule } from '../auth/auth.module';
import { OwnershipGuard } from '../../common/guards/ownership.guard';

@Module({
  imports: [AuthModule],
  controllers: [StudentsController],
  providers: [StudentsService, OwnershipGuard],
  exports: [StudentsService],
})
export class StudentsModule {}
