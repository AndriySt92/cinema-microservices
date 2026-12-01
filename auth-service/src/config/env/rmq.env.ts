import { registerAs } from '@nestjs/config';

import { validateEnv } from '@/shared/utils';

import type { RmqConfig } from '../interfaces';
import { RmqValidator } from '../validators';

export const rmqEnv = registerAs<RmqConfig>('rmq', () => {
	const env = validateEnv(process.env, RmqValidator);
	return {
		url: env.RMQ_URL,
		notificationsQueue: env.RMQ_NOTIFICATIONS_QUEUE,
	};
});
