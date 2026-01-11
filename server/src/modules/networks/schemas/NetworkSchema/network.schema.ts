import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NetworkDocument = Network & Document;

@Schema({ timestamps: true })
export class Network {
  @Prop({ required: true })
  name: string;

  @Prop()
  cidr?: string;
}

export const NetworkSchema = SchemaFactory.createForClass(Network);

NetworkSchema.index({ name: 1 });

