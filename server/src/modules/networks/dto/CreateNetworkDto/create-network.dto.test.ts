import { CreateNetworkSchema } from './create-network.dto';

describe('CreateNetworkDto', () => {
  it('should validate with valid data', () => {
    const validData = {
      name: 'Test Network',
      cidr: '192.168.1.0/24',
    };

    const result = CreateNetworkSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual(validData);
    }
  });

  it('should fail without name', () => {
    const invalidData = {
      cidr: '192.168.1.0/24',
    };

    const result = CreateNetworkSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should validate with optional cidr', () => {
    const validData = {
      name: 'Test Network',
    };

    const result = CreateNetworkSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Test Network');
    }
  });

  it('should fail with empty name', () => {
    const invalidData = {
      name: '',
    };

    const result = CreateNetworkSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
