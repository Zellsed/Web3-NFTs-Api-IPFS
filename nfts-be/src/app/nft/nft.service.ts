import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { NftEntity, UserEntity } from 'src/core/lib/database/entities';
import {
  NftRepository,
  UserRepository,
} from 'src/core/lib/database/repositories';
import { createNftDto } from './dto/createNft.dto';

@Injectable()
export class NftService {
  constructor(
    @InjectRepository(NftEntity)
    private readonly nftRepository: NftRepository,

    @InjectRepository(UserEntity)
    private readonly userRepository: UserRepository,
  ) {}

  async getNfts() {
    return await this.nftRepository.find();
  }

  async getNftDetail(nftId: number) {
    const exist = await this.nftRepository.findOne({ where: { id: nftId } });

    if (!exist) {
      throw new Error('Nft not found');
    }

    return exist;
  }

  async createNft(userId: number, body: createNftDto) {
    const existUser = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!existUser) {
      throw new Error('User not found');
    }

    const nft = this.nftRepository.create({
      title: body.title,
      description: body.description,
      category: body.cartegory,
      image: body.image,
      address: body.address,
      email: body.email,
      user: existUser,
    });

    return await this.nftRepository.save(nft);
  }
}
