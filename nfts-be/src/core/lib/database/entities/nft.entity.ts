import {
  BeforeUpdate,
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';

@Entity('nft')
export class NftEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'text',
    name: 'title',
    nullable: true,
  })
  title: string;

  @Column({
    type: 'text',
    name: 'description',
    nullable: true,
  })
  description: string;

  @Column({
    type: 'varchar',
    name: 'category',
    length: 255,
    nullable: true,
  })
  category: string;

  @Column({
    type: 'varchar',
    name: 'image',
    length: 255,
    nullable: true,
  })
  image: string;

  @Column({
    type: 'varchar',
    name: 'address',
    length: 255,
    nullable: true,
  })
  address: string;

  @Column({
    type: 'varchar',
    name: 'email',
    length: 255,
    nullable: true,
  })
  email: string;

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

  @ManyToOne(() => UserEntity, (user) => user.nfts)
  user: UserEntity;
}
