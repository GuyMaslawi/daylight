import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { RuleType, Protocol, DeviceScopeMode } from '../../schemas/RuleSchema/rule.schema';

const TargetSchema = z.object({
  domains: z.array(z.string()).optional(),
  ports: z.array(z.number().int().positive()).optional(),
  protocol: z.nativeEnum(Protocol).optional(),
}).optional();

const DeviceScopeSchema = z.object({
  mode: z.nativeEnum(DeviceScopeMode).optional(),
  deviceIds: z.array(z.string()).optional(),
}).optional();

export const UpdateRuleSchema = z.object({
  name: z.string().min(1).optional(),
  enabled: z.boolean().optional(),
  type: z.nativeEnum(RuleType).optional(),
  target: TargetSchema,
  deviceScope: DeviceScopeSchema,
  description: z.string().optional(),
});

export class UpdateRuleDto extends createZodDto(UpdateRuleSchema) {}
