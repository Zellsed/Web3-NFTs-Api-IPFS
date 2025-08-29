import { Module } from '@nestjs/common';
import { UserModule } from './app/user/user.module';
import { NftModule } from './app/nft/nft.module';
import { MailModule } from './core/lib/mail/mail.module';
import { AuthModule } from './app/auth/auth.module';
import { NftEntity, UserEntity } from './core/lib/database/entities';
import {
  NftRepository,
  UserRepository,
} from './core/lib/database/repositories';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

const entities = [NftEntity, UserEntity];

const respositories = [NftRepository, UserRepository];

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('POSTGRES_HOST'),
        port: configService.get('POSTGRES_PORT'),
        username: configService.get('POSTGRES_USER'),
        password: configService.get('POSTGRES_PASSWORD'),
        database: configService.get('POSTGRES_DB'),
        entities: [NftEntity, UserEntity],
        synchronize: true,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([...entities]),
    UserModule,
    NftModule,
    MailModule,
    AuthModule,
  ],
  controllers: [],
  providers: [...respositories],
})
export class AppModule {}
