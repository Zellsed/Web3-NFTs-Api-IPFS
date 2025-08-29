import { EntityRepository, Repository } from 'typeorm';
import { NftEntity } from '../entities';

@EntityRepository(NftEntity)
export class NftRepository extends Repository<NftEntity> {}
