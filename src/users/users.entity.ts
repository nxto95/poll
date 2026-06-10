import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Poll } from '../poll/poll.entity';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  @Index('unique_email', { unique: true })
  email: string;
  @Column()
  @Index('unique_username', { unique: true })
  username: string;
  @Column({ select: false })
  password: string;
  @OneToMany(() => Poll, (poll) => poll.creator)
  polls: Poll[];
  @CreateDateColumn()
  createdAt: Date;
  @UpdateDateColumn()
  updatedAt: Date;
  @DeleteDateColumn()
  deletedAt: Date;
}
