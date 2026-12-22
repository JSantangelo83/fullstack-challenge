import { Injectable, Logger } from '@nestjs/common';
import type { SmsMessage, SmsProvider } from '../../notifications/channels/sms/sms.provider.js';

@Injectable()
export class LogSmsAdapter implements SmsProvider {
  private logger = new Logger(LogSmsAdapter.name);

  async send(message: SmsMessage) {
    this.logger.log(`SMS to ${message.to}: ${message.body}`);
  }
}