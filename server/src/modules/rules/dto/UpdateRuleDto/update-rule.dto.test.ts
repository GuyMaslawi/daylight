import { UpdateRuleSchema } from './update-rule.dto';
import { RuleType, DeviceScopeMode } from '../../schemas/RuleSchema/rule.schema';

describe('UpdateRuleDto', () => {
  it('should validate with partial data', () => {
    const validData = {
      name: 'Updated Rule',
    };

    const result = UpdateRuleSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Updated Rule');
    }
  });

  it('should validate with empty object', () => {
    const result = UpdateRuleSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('should validate with full update', () => {
    const validData = {
      name: 'Updated Rule',
      enabled: false,
      type: RuleType.DOMAIN,
      target: {
        domains: ['example.com'],
      },
      deviceScope: {
        mode: DeviceScopeMode.INCLUDE,
        deviceIds: ['507f1f77bcf86cd799439011'],
      },
    };

    const result = UpdateRuleSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Updated Rule');
      expect(result.data.enabled).toBe(false);
    }
  });

  it('should fail with empty name string', () => {
    const invalidData = {
      name: '',
    };

    const result = UpdateRuleSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
