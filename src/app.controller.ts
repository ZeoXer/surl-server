import { Controller, Get, Param, Redirect } from '@nestjs/common';
import type { HttpRedirectResponse } from '@nestjs/common/interfaces';
import { AppService } from './app.service';
import { UrlService } from './url/url.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly urlService: UrlService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get(':shortUrl')
  @Redirect()
  async redirectShortUrl(
    @Param() params: { shortUrl: string },
  ): Promise<HttpRedirectResponse> {
    const originalUrl = await this.urlService.getOriginalUrl(params.shortUrl);
    if (originalUrl) {
      return { url: originalUrl, statusCode: 302 };
    } else {
      return { url: '/', statusCode: 404 };
    }
  }
}
