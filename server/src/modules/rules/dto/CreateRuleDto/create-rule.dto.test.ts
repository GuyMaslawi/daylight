import { CreateRuleSchema, RuleType, DeviceScopeMode, Protocol } from './create-rule.dto';

describe('CreateRuleDto', () => {
  it('should validate domain rule', () => {
    const validData = {
      name: 'Block Social Media',
      enabled: true,
      type: RuleType.DOMAIN,
      target: {
        domains: ['facebook.com', 'twitter.com'],
      },
      deviceScope: {
        mode: DeviceScopeMode.ALL_DEVICES,
      },
    };

    const result = CreateRuleSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.type).toBe(RuleType.DOMAIN);
      expect(result.data.target.domains).toEqual(['facebook.com', 'twitter.com']);
    }
  });

  it('should validate service rule', () => {
    const validData = {
      name: 'Block HTTP',
      enabled: true,
      type: RuleType.SERVICE,
      target: {
        ports: [80, 443],
        protocol: Protocol.TCP,
      },
      deviceScope: {
        mode: DeviceScopeMode.INCLUDE,
        deviceIds: ['507f1f77bcf86cd799439011'],
      },
    };

    const result = CreateRuleSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.type).toBe(RuleType.SERVICE);
      expect(result.data.target.ports).toEqual([80, 443]);
    }
  });

  it('should fail without name', () => {
    const invalidData = {
      type: RuleType.DOMAIN,
      target: { domains: ['example.com'] },
      deviceScope: { mode: DeviceScopeMode.ALL_DEVICES },
    };

    const result = CreateRuleSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should fail without type', () => {
    const invalidData = {
      name: 'Test Rule',
      target: { domains: ['example.com'] },
      deviceScope: { mode: DeviceScopeMode.ALL_DEVICES },
    };

    const result = CreateRuleSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
