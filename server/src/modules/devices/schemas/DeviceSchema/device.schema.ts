import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DeviceDocument = Device & Document;

@Schema({ timestamps: true })
export class Device {
  @Prop({ type: Types.ObjectId, ref: 'Network', required: true, index: true })
  networkId: Types.ObjectId;

  @Prop({ required: true, index: true })
  ip: string;

  @Prop()
  hostname?: string;

  @Prop()
  mac?: string;

  @Prop()
  vendor?: string;

  @Prop()
  os?: string;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop()
  lastSeenAt?: Date;
}

export const DeviceSchema = SchemaFactory.createForClass(Device);

DeviceSchema.index({ networkId: 1, ip: 1 });
DeviceSchema.index({ networkId: 1, hostname: 1 });
DeviceSchema.index({ networkId: 1, mac: 1 });

