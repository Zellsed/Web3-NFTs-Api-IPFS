import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { createAuthDto } from './dto/createAuth.dto';
import { loginAuthDto } from './dto/loginAuth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async singup(@Body() body: createAuthDto) {
    return await this.authService.singup(body);
  }

  @Post('login')
  async login(@Body() body: loginAuthDto) {
    return await this.authService.login(body);
  }
}
