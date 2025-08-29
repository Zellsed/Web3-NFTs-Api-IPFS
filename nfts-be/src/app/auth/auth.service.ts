import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { createAuthDto } from './dto/createAuth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/core/lib/database/entities';
import { UserRepository } from 'src/core/lib/database/repositories';
import * as bcrypt from 'bcrypt';
import { loginAuthDto } from './dto/loginAuth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRepository(UserEntity)
    private readonly userRepository: UserRepository,
  ) {}

  async singup(body: createAuthDto) {
    const existEmail = await this.userRepository.findOne({
      where: { email: body.email },
    });

    if (existEmail) {
      throw new Error('Email already exist');
    }

    if (body.password !== body.passwordConfirm) {
      throw new Error('Password not match');
    }

    body.password = await bcrypt.hash(body.password, 10);

    delete body.passwordConfirm;

    const userData = this.userRepository.create(body);

    const user = await this.userRepository.save(userData);

    const accessToken = await this.createAccessToken(
      user.id,
      user.email,
      user.role,
    );

    return {
      status: 'success',
      data: accessToken,
    };
  }

  async login(body: loginAuthDto) {
    const user = await this.userRepository.findOne({
      where: { email: body.email },
    });

    if (!user) {
      throw new Error('User not found');
    }

    const checkPassword = await bcrypt.compare(body.password, user.password);

    if (!checkPassword) {
      throw new Error('Password not match');
    }

    const accessToken = await this.createAccessToken(
      user.id,
      user.email,
      user.role,
    );

    return {
      status: 'success',
      data: accessToken,
    };
  }

  async createAccessToken(id: number, email: string, role: string) {
    const payload = { id, email, role };

    return this.jwtService.signAsync(payload);
  }
}
