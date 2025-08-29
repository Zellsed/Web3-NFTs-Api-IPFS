import { Module } from '@nestjs/common';
import { NftService } from './nft.service';
import { NftController } from './nft.controller';
import { NftRepository } from 'src/core/lib/database/repositories';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NftEntity, UserEntity } from 'src/core/lib/database/entities';

@Module({
  imports: [TypeOrmModule.forFeature([NftEntity, UserEntity])],
  providers: [NftService, NftRepository],
  controllers: [NftController],
})
export class NftModule {}
