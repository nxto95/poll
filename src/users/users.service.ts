import {
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { CreateUserDto } from './users.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './users.entity';
import { QueryFailedError, Repository } from 'typeorm';
import * as argon from 'argon2';

@Injectable()
export class UsersService {
  logger = new Logger(UsersService.name);
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}
  async create(dto: CreateUserDto) {
    try {
      const hashedPass = await argon.hash(dto.password);
      const user = this.userRepo.create({
        username: dto.username,
        email: dto.email,
        password: hashedPass,
      });
      return await this.userRepo.save(user);
    } catch (error) {
      this.logger.error(error);
      if (error instanceof HttpException) throw error;
      if (error instanceof QueryFailedError) {
        const dbError = error.driverError as {
          code: string;
          constraint: string;
        };
        if (dbError.code === '23505') {
          if (dbError.constraint === 'unique_email')
            throw new ConflictException('email exists');
          if (dbError.constraint === 'unique_username')
            throw new ConflictException('username exists');
        }
      }
      throw new InternalServerErrorException(UsersService.name);
    }
  }

  async findUserForAuth(email: string) {
    return await this.userRepo.findOne({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
        username: true,
      },
    });
  }
}
