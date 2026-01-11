import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { RuleType, Protocol, DeviceScopeMode } from '../../schemas/RuleSchema/rule.schema';

export { RuleType, Protocol, DeviceScopeMode };

const TargetSchema = z.object({
  domains: z.array(z.string()).optional(),
  ports: z.array(z.number().int().positive()).optional(),
  protocol: z.nativeEnum(Protocol).optional(),
});

const DeviceScopeSchema = z.object({
  mode: z.nativeEnum(DeviceScopeMode),
  deviceIds: z.array(z.string()).optional(),
});

export const CreateRuleSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  enabled: z.boolean().optional().default(true),
  type: z.nativeEnum(RuleType),
  target: TargetSchema,
  deviceScope: DeviceScopeSchema,
  description: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.type === RuleType.DOMAIN) {
    if (!data.target.domains || data.target.domains.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Domains must be provided for DOMAIN type rules',
        path: ['target', 'domains'],
      });
    }
    if (data.target.ports && data.target.ports.length > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Ports should not be provided for DOMAIN type rules',
        path: ['target', 'ports'],
      });
    }
  } else if (data.type === RuleType.SERVICE) {
    if (!data.target.ports || data.target.ports.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Ports must be provided for SERVICE type rules',
        path: ['target', 'ports'],
      });
    }
    if (!data.target.protocol) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Protocol must be provided for SERVICE type rules',
        path: ['target', 'protocol'],
      });
    }
    if (data.target.domains && data.target.domains.length > 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Domains should not be provided for SERVICE type rules',
        path: ['target', 'domains'],
      });
    }
  }

  if (data.deviceScope.mode === DeviceScopeMode.INCLUDE) {
    if (!data.deviceScope.deviceIds || data.deviceScope.deviceIds.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'deviceIds must be provided when mode is INCLUDE',
        path: ['deviceScope', 'deviceIds'],
      });
    }
  }
});

export class CreateRuleDto extends createZodDto(CreateRuleSchema) {}
