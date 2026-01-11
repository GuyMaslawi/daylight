import { z } from 'zod';

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(20),
});

export const sortSchema = z.object({
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export const searchSchema = z.object({
  search: z.string().optional(),
});

export const idSchema = z.string().min(1, 'ID is required');

export const optionalStringSchema = z.string().optional();

export const requiredStringSchema = (message = 'This field is required') =>
  z.string().min(1, message);

export const emailSchema = z.string().email('Invalid email address');

export const urlSchema = z.string().url('Invalid URL');

export const ipAddressSchema = z.string().regex(
  /^(\d{1,3}\.){3}\d{1,3}$/,
  'Invalid IP address format',
);

export const macAddressSchema = z.string().regex(
  /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/,
  'Invalid MAC address format',
);

export const portSchema = z.number().int().positive().max(65535);

export const tagsSchema = z.array(z.string()).default([]);

