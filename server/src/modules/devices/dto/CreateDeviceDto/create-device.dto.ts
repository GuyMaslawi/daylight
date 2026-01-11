import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateDeviceSchema = z.object({
  networkId: z.string().min(1, 'Network ID is required'),
  ip: z.string().min(1, 'IP address is required'),
  hostname: z.string().optional(),
  mac: z.string().optional(),
  vendor: z.string().optional(),
  os: z.string().optional(),
  tags: z.array(z.string()).optional(),
  lastSeenAt: z.coerce.date().optional(),
});

export class CreateDeviceDto extends createZodDto(CreateDeviceSchema) {}
