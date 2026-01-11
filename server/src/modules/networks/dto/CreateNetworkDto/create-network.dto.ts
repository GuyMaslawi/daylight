import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateNetworkSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  cidr: z.string().optional(),
});

export class CreateNetworkDto extends createZodDto(CreateNetworkSchema) {}
