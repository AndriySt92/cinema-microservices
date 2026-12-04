import { Module } from '@nestjs/common';

import { MessagingModule } from '@/infrastructure';
import { UserRepository } from '@/shared/repositories';

import { OtpModule } from '../otp';

import { AccountController } from './account.controller';
import { AccountRepository } from './account.repository';
import { AccountService } from './account.service';

@Module({
	imports: [OtpModule, MessagingModule],
	controllers: [AccountController],
	providers: [AccountService, AccountRepository, UserRepository],
})
export class AccountModule {}
