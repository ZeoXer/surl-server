import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { LineBotController } from './line-bot.controller';
import { LineBotService } from './line-bot.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import LineBotConfigFactory from 'src/config/line-bot.config';
import { UrlModule } from 'src/url/url.module';
import { middleware as lineMiddleware } from '@line/bot-sdk';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [LineBotConfigFactory],
    }),
    UrlModule,
  ],
  controllers: [LineBotController],
  providers: [LineBotService],
})
export class LineBotModule implements NestModule {
  constructor(private readonly configService: ConfigService) {}

  configure(consumer: MiddlewareConsumer) {
    const lineConfig = {
      channelSecret: this.configService.get<string>(
        'line-bot.channelSecret',
      ) as string,
      channelAccessToken: this.configService.get<string>(
        'line-bot.channelAccessToken',
      ) as string,
    };

    consumer.apply(lineMiddleware(lineConfig)).forRoutes({
      path: 'line-bot/callback',
      method: RequestMethod.POST,
    });
  }
}
