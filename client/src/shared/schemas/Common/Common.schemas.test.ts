import { describe, it, expect } from 'vitest';
import {
  paginationSchema,
  idSchema,
  emailSchema,
  ipAddressSchema,
  macAddressSchema,
  portSchema,
} from './Common.schemas';

describe('Common.schemas', () => {
  it('should validate pagination schema', () => {
    const result = paginationSchema.safeParse({ page: 1, limit: 20 });
    expect(result.success).toBe(true);
  });

  it('should validate id schema', () => {
    const result = idSchema.safeParse('123');
    expect(result.success).toBe(true);
  });

  it('should validate email schema', () => {
    const result = emailSchema.safeParse('test@example.com');
    expect(result.success).toBe(true);
  });

  it('should validate IP address schema', () => {
    const result = ipAddressSchema.safeParse('192.168.1.1');
    expect(result.success).toBe(true);
  });

  it('should validate MAC address schema', () => {
    const result = macAddressSchema.safeParse('00:11:22:33:44:55');
    expect(result.success).toBe(true);
  });

  it('should validate port schema', () => {
    const result = portSchema.safeParse(8080);
    expect(result.success).toBe(true);
  });
});

