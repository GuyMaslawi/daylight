import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const UpdateNetworkSchema = z.object({
  name: z.string().min(1).optional(),
  cidr: z.string().optional(),
});

export class UpdateNetworkDto extends createZodDto(UpdateNetworkSchema) {}
