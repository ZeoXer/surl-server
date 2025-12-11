import { Injectable } from '@nestjs/common';
import { messagingApi, TextMessage, WebhookEvent } from '@line/bot-sdk';
import { ConfigService } from '@nestjs/config';
import { UrlService } from 'src/url/url.service';

const { MessagingApiClient } = messagingApi;

@Injectable()
export class LineBotService {
  private client: messagingApi.MessagingApiClient;

  constructor(
    private readonly configService: ConfigService,
    private readonly urlService: UrlService,
  ) {
    const channelAccessToken = this.configService.get<string>(
      'line-bot.channelAccessToken',
    );
    if (!channelAccessToken) {
      throw new Error('LINE Bot channel access token is not configured.');
    }
    this.client = new MessagingApiClient({ channelAccessToken });
  }

  async handleEvents(events: WebhookEvent[]): Promise<any> {
    const results = await Promise.all(
      events.map(async (event) => {
        if (event.type === 'message' && event.message.type === 'text') {
          return await this.handleTextMessage(
            event.replyToken,
            event.message.text,
          );
        }
        return null;
      }),
    );

    return results;
  }

  private async handleTextMessage(
    replyToken: string,
    text: string,
  ): Promise<messagingApi.ReplyMessageResponse> {
    const trimmedText = text.trim();

    try {
      const shortUrl = await this.urlService.shortenUrl(trimmedText);
      const text = shortUrl
        ? `轉換成功！您的短網址是：\n${this.configService.get<string>('SURL_BASE_URL')}/${shortUrl.shortUrl}`
        : '無效的網址格式。請確保網址以 "http://" 或 "https://" 開頭。';
      const reply: TextMessage = {
        type: 'text',
        text,
      };
      return await this.client.replyMessage({ replyToken, messages: [reply] });
    } catch (error) {
      console.error(error);
      return await this.client.replyMessage({
        replyToken,
        messages: [
          {
            type: 'text',
            text: '系統發生錯誤，請稍候再試',
          },
        ],
      });
    }
  }
}
