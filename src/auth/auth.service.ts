import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from '../users/users.dto';
import { UsersService } from '../users/users.service';
import * as argon from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jetService: JwtService,
    private readonly config: ConfigService,
  ) {}
  async validateUser(email: string, password: string) {
    const user = await this.usersService.findUserForAuth(email);
    if (!user) throw new UnauthorizedException('invalid credentials');
    const isPassMatch = await argon.verify(user.password, password);
    if (!isPassMatch) throw new UnauthorizedException('invalid credentials');
    return user;
  }
  async register(dto: CreateUserDto) {
    const user = await this.usersService.create(dto);
    const accessToken = await this.registerToken(user.id);
    return accessToken;
  }
  async login(id: string) {
    const accessToken = await this.registerToken(id);
    return accessToken;
  }
  async logout() {}

  async registerToken(id: string) {
    return await this.jetService.signAsync(
      { id },
      {
        secret: this.config.getOrThrow('JWT_ACCESS_SECRET'),
        expiresIn: this.config.getOrThrow('JWT_ACCESS_EXPIRY'),
      },
    );
  }
}
