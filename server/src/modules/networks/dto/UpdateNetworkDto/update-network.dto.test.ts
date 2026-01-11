import { UpdateNetworkSchema } from './update-network.dto';

describe('UpdateNetworkDto', () => {
  it('should validate with partial data', () => {
    const validData = {
      name: 'Updated Network',
    };

    const result = UpdateNetworkSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Updated Network');
    }
  });

  it('should validate with empty object', () => {
    const result = UpdateNetworkSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('should validate with all fields', () => {
    const validData = {
      name: 'Updated Network',
      cidr: '10.0.0.0/8',
    };

    const result = UpdateNetworkSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual(validData);
    }
  });

  it('should fail with empty name string', () => {
    const invalidData = {
      name: '',
    };

    const result = UpdateNetworkSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
