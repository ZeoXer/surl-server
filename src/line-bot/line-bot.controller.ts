import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { LineBotService } from './line-bot.service';
import type { Request, Response } from 'express';
import type { WebhookRequestBody } from '@line/bot-sdk';

@Controller('line-bot')
export class LineBotController {
  constructor(private readonly lineBotService: LineBotService) {}

  @Post('callback')
  async callback(
    @Req() req: Request,
    @Body() body: WebhookRequestBody,
    @Res() res: Response,
  ) {
    const events = body.events;

    try {
      if (events && events.length > 0) {
        await this.lineBotService.handleEvents(events);
      } else {
        console.log('No events to process.');
      }
    } catch (error) {
      console.error(error);
    }

    return res.status(200).send('OK');
  }
}
