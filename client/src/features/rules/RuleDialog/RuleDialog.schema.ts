import { z } from 'zod';
import { RuleType, DeviceScopeMode, Protocol } from '../../../api/RulesApi/rulesApi';
import { requiredStringSchema } from '../../../shared/schemas';

export const ruleFormSchema = z
  .object({
    name: requiredStringSchema('Name is required'),
    enabled: z.boolean(),
    type: z.nativeEnum(RuleType),
    description: z.string().optional(),
    domains: z.array(z.string()),
    ports: z.array(z.string()),
    protocol: z.nativeEnum(Protocol),
    deviceScopeMode: z.nativeEnum(DeviceScopeMode),
    deviceIds: z.array(z.string()),
  })
  .superRefine((data, ctx) => {
    if (data.type === RuleType.DOMAIN) {
      const filteredDomains = data.domains.filter((d) => d.trim());
      if (filteredDomains.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'At least one domain is required',
          path: ['domains'],
        });
      }
    } else if (data.type === RuleType.SERVICE) {
      const filteredPorts = data.ports.filter((p) => p.trim());
      if (filteredPorts.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'At least one port is required',
          path: ['ports'],
        });
      }
      const invalidPorts = filteredPorts.filter((p) => isNaN(Number(p)) || Number(p) <= 0);
      if (invalidPorts.length > 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'All ports must be valid positive numbers',
          path: ['ports'],
        });
      }
    }
    if (data.deviceScopeMode === DeviceScopeMode.INCLUDE && data.deviceIds.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'At least one device must be selected',
        path: ['deviceIds'],
      });
    }
  });

export type RuleFormData = z.infer<typeof ruleFormSchema>;

