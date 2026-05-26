import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { DebugController } from './debug.controller';

@Module({
  imports: [UsersModule],
  controllers: [DebugController],
})
export class DebugModule {}
