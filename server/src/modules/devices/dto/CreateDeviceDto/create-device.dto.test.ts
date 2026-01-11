import { CreateDeviceSchema } from './create-device.dto';

describe('CreateDeviceDto', () => {
  it('should validate with valid data', () => {
    const validData = {
      networkId: '507f1f77bcf86cd799439011',
      ip: '192.168.1.1',
      hostname: 'device1',
      mac: '00:11:22:33:44:55',
      vendor: 'Apple',
      os: 'iOS',
      tags: ['mobile', 'iphone'],
    };

    const result = CreateDeviceSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.ip).toBe('192.168.1.1');
      expect(result.data.tags).toEqual(['mobile', 'iphone']);
    }
  });

  it('should validate with minimal required fields', () => {
    const validData = {
      networkId: '507f1f77bcf86cd799439011',
      ip: '192.168.1.1',
    };

    const result = CreateDeviceSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.ip).toBe('192.168.1.1');
    }
  });

  it('should fail without networkId', () => {
    const invalidData = {
      ip: '192.168.1.1',
    };

    const result = CreateDeviceSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should fail without ip', () => {
    const invalidData = {
      networkId: '507f1f77bcf86cd799439011',
    };

    const result = CreateDeviceSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
