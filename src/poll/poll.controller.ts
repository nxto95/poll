import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { PollService } from './poll.service';
import { CreatePollDto } from './poll.dto';
import { CurrentUser } from '../auth/decorators/current-user/current-user.decorator';
import { AccessGuard } from '../auth/guards/access.guard';

@Controller('poll')
@UseGuards(AccessGuard)
export class PollController {
  constructor(private readonly pollService: PollService) {}

  @Post()
  async create(
    @CurrentUser() user: { id: string },
    @Body() dto: CreatePollDto,
  ) {
    return await this.pollService.create(user.id, dto);
  }

  @Get()
  async getAll() {
    return await this.pollService.getAll();
  }

  @Get(':id')
  async getOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.pollService.getOne(id);
  }
}
