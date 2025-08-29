import { Role } from '../../../../common/enum';
import {
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { NftEntity } from './nft.entity';

@Entity('user')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    name: 'name',
    length: 255,
    nullable: true,
  })
  name: string;

  @Column({
    type: 'varchar',
    name: 'email',
    length: 255,
    nullable: true,
  })
  email: string;

  @Column({
    type: 'varchar',
    name: 'role',
    enum: Role,
    length: 255,
    default: Role.USER,
  })
  role: string;

  @Column({
    type: 'varchar',
    name: 'password',
    length: 255,
    nullable: true,
  })
  password: string;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @Column({
    name: 'updated_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @BeforeUpdate() updateDates() {
    this.updatedAt = new Date();
  }

  @OneToMany(() => NftEntity, (nft) => nft.user)
  nfts: NftEntity[];
}
