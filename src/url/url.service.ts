import { Injectable } from '@nestjs/common';
import { IdService, TIMESTAMP_START_POINT } from 'src/id/id.service';
import { Url } from './url.entity';
import { InjectModel } from '@nestjs/mongoose';
import { UrlDocument, UrlModel } from 'src/schema/url.model';
import { Model } from 'mongoose';

@Injectable()
export class UrlService {
  constructor(
    private readonly idService: IdService,
    @InjectModel(UrlModel.name) private readonly urlModel: Model<UrlDocument>,
  ) {}

  decimalToBase62(num: number): string {
    const chars =
      '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

    let result = '';
    while (num > 0) {
      const remainder = num % 62;
      result += chars[remainder];
      num = Math.floor(num / 62);
    }

    return result;
  }

  async shortenUrl(originalUrl: string): Promise<Url | null> {
    const checkExisting = await this.urlModel.findOne({
      originalUrl: originalUrl,
    });

    if (checkExisting) {
      return checkExisting;
    }
    if (
      !originalUrl.startsWith('http://') &&
      !originalUrl.startsWith('https://')
    ) {
      return null;
    }
    const id = this.idService.generateId();
    const hash = this.decimalToBase62(id.decimal);

    const urlData: Url = {
      binaryId: id.binary,
      shortUrl: hash,
      originalUrl: originalUrl,
    };

    await this.urlModel.create(urlData);

    return {
      binaryId: id.binary,
      shortUrl: hash,
      originalUrl: originalUrl,
    };
  }

  async getOriginalUrl(shortUrl: string): Promise<string | null> {
    const url = await this.urlModel.findOne({ shortUrl: shortUrl });
    return url ? url.originalUrl : null;
  }

  async getUrlTimestamp(shortUrl: string): Promise<Date | null> {
    const url = await this.urlModel.findOne({ shortUrl: shortUrl });
    if (url) {
      const timestamp = url.binaryId.slice(1, 42);
      const timestampNumber = parseInt(timestamp, 2) + TIMESTAMP_START_POINT;
      return new Date(timestampNumber);
    }
    return null;
  }
}
