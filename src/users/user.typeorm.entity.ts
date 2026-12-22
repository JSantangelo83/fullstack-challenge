import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import type { Role, User } from './user.js';

@Entity('users')
export class UserEntity implements User {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'varchar', unique: true, nullable: true })
  pushToken: string | null;

  @Column({ name: 'password_hash' })
  passwordHash: string;

  @Column('text', { array: true, default: '{}' })
  roles: Role[];

  @Column({ type: 'varchar', length: 16, nullable: true })
  phone: string | null;
}
