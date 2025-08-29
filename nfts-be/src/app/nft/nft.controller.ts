import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { NftService } from './nft.service';
import { AuthGuard } from 'src/core/guard/auth/auth.guard';
import { Request } from 'express';
import { createNftDto } from './dto/createNft.dto';

@Controller('nft')
export class NftController {
  constructor(private readonly nftService: NftService) {}

  @Get('get-all')
  async getNfts() {
    return await this.nftService.getNfts();
  }

  @Get('/:id')
  async getNftDetail(@Param('id') nftId: number) {
    return await this.nftService.getNftDetail(nftId);
  }

  @Post('create')
  @UseGuards(AuthGuard)
  async createNft(@Req() req: Request, @Body() body: createNftDto) {
    return await this.nftService.createNft(req.user.id, body);
  }
}
