import { Controller, Get, Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { DebugModule } from './debug/debug.module';

@Controller()
class HealthController {
  @Get('health')
  health() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}

@Module({
  imports: [UsersModule, DebugModule],
  controllers: [HealthController],
})
export class AppModule {}
