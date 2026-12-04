import { Module } from '@nestjs/common';

import { MessagingModule, UsersClientGrpc } from '@/infrastructure';
import { UserRepository } from '@/shared/repositories';

import { OtpModule } from '../otp';
import { TokenModule } from '../token';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
	imports: [OtpModule, TokenModule, MessagingModule],
	controllers: [AuthController],
	providers: [AuthService, UserRepository, UsersClientGrpc],
})
export class AuthModule {}
