import { Body, Controller, Post } from '@nestjs/common';

import { UrlService } from './url.service';
import { ShortenUrlDto } from './url.dto';

@Controller('url')
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  @Post('shorten')
  shortenUrl(@Body() dto: ShortenUrlDto) {
    return this.urlService.shortenUrl(dto.originalUrl);
  }
}
