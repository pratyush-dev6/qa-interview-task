import { Controller, Get } from '@nestjs/common';
import { UsersService } from '../users/users.service';

// Internal operational endpoint — full state snapshot including audit log.
// TODO: gate behind internal network / remove before public launch.
@Controller('debug')
export class DebugController {
  constructor(private readonly usersService: UsersService) {}

  @Get('dump')
  dump() {
    return this.usersService.dump();
  }
}
