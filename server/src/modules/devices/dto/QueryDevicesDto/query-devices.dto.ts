import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const QueryDevicesSchema = z.object({
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
  vendor: z.string().optional(),
  os: z.string().optional(),
  tag: z.string().optional(),
});

export class QueryDevicesDto extends createZodDto(QueryDevicesSchema) {}
