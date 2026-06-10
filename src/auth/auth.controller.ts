import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/users.dto';
// import { AccessGuard } from './guards/access.guard';
import { LocalGuard } from './guards/local.guard';
import { CurrentUser } from './decorators/current-user/current-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: CreateUserDto) {
    return await this.authService.register(dto);
  }

  @Post('login')
  @UseGuards(LocalGuard)
  async login(@CurrentUser() user: { id: string }) {
    return await this.authService.login(user.id);
  }

  // @Post('logout')
  // @UseGuards(AccessGuard)
  // async logout(@CurrentUser() user: { id: string }) {
  //   return await this.authService.logout();
  // }
}
