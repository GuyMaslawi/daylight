import { z } from 'zod';
import { ipAddressSchema, macAddressSchema, tagsSchema, optionalStringSchema } from '../../../shared/schemas/Common/Common.schemas';

export const deviceFormSchema = z.object({
  ip: ipAddressSchema,
  hostname: optionalStringSchema,
  mac: macAddressSchema.optional(),
  vendor: optionalStringSchema,
  os: optionalStringSchema,
  tags: tagsSchema,
});

export type DeviceFormData = z.infer<typeof deviceFormSchema>;

