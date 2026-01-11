import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RuleDocument = Rule & Document;

export enum RuleType {
  DOMAIN = 'DOMAIN',
  SERVICE = 'SERVICE',
}

export enum Protocol {
  TCP = 'TCP',
  UDP = 'UDP',
  ANY = 'ANY',
}

export enum DeviceScopeMode {
  ALL_DEVICES = 'ALL_DEVICES',
  INCLUDE = 'INCLUDE',
}

@Schema({ timestamps: true })
export class Rule {
  @Prop({ type: Types.ObjectId, ref: 'Network', required: true, index: true })
  networkId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ default: true })
  enabled: boolean;

  @Prop({ type: String, enum: RuleType, required: true })
  type: RuleType;

  @Prop({
    type: {
      domains: [{ type: String }],
      ports: [{ type: Number }],
      protocol: { type: String, enum: Protocol },
    },
    required: true,
  })
  target: {
    domains?: string[];
    ports?: number[];
    protocol?: Protocol;
  };

  @Prop({
    type: {
      mode: { type: String, enum: DeviceScopeMode, default: DeviceScopeMode.ALL_DEVICES },
      deviceIds: [{ type: Types.ObjectId }],
    },
    required: true,
  })
  deviceScope: {
    mode: DeviceScopeMode;
    deviceIds?: Types.ObjectId[];
  };

  @Prop()
  description?: string;
}

export const RuleSchema = SchemaFactory.createForClass(Rule);

RuleSchema.index({ networkId: 1, enabled: 1 });
RuleSchema.index({ networkId: 1, type: 1 });

