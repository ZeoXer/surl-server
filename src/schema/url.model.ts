import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UrlDocument = UrlModel & Document;

@Schema()
export class UrlModel {
  static name = 'Url';

  @Prop({ required: true, length: 48 })
  binaryId: string;

  @Prop({ required: true })
  shortUrl: string;

  @Prop({ required: true })
  originalUrl: string;
}

export const UrlSchema = SchemaFactory.createForClass(UrlModel);
