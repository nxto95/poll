import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Poll } from './poll.entity';
import { CreatePollDto } from './poll.dto';

@Injectable()
export class PollService {
  logger = new Logger(PollService.name);
  constructor(
    @InjectRepository(Poll) private readonly pollRepo: Repository<Poll>,
  ) {}

  async create(id: string, dto: CreatePollDto) {
    try {
      const poll = this.pollRepo.create({
        result: dto.result,
        creator: { id },
      });
      return await this.pollRepo.save(poll);
    } catch (error) {
      this.logger.error(error);
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException(PollService.name);
    }
  }

  async getAll() {
    return await this.pollRepo.find();
  }

  async getOne(pollId: string) {
    const poll = await this.pollRepo.findOne({
      where: {
        id: pollId,
      },
    });
    if (!poll) throw new NotFoundException('poll not found');
    return poll;
  }
}
