import { Module } from '@nestjs/common';
import { UrlService } from './url.service';
import { UrlController } from './url.controller';
import { IdModule } from 'src/id/id.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UrlModel, UrlSchema } from 'src/schema/url.model';

@Module({
  imports: [
    IdModule,
    MongooseModule.forFeature([{ name: UrlModel.name, schema: UrlSchema }]),
  ],
  providers: [UrlService],
  controllers: [UrlController],
  exports: [UrlService],
})
export class UrlModule {}
