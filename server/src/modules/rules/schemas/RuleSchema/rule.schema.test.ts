import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { Model } from 'mongoose';
import { Rule, RuleSchema, RuleType, DeviceScopeMode, Protocol } from './rule.schema';

describe('RuleSchema', () => {
  let model: Model<Rule>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: getModelToken(Rule.name),
          useValue: {
            new: jest.fn(),
            constructor: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            updateOne: jest.fn(),
            deleteOne: jest.fn(),
          },
        },
      ],
    }).compile();

    model = module.get<Model<Rule>>(getModelToken(Rule.name));
  });

  it('should be defined', () => {
    expect(model).toBeDefined();
  });

  it('should have networkId as required field', () => {
    const schema = RuleSchema;
    expect(schema.path('networkId')).toBeDefined();
    expect(schema.path('networkId').isRequired).toBe(true);
  });

  it('should have type enum validation', () => {
    const schema = RuleSchema;
    expect(schema.path('type')).toBeDefined();
    const typePath = schema.path('type') as any;
    if (typePath.enumValues) {
      expect(typePath.enumValues).toEqual(['DOMAIN', 'SERVICE']);
    }
  });
});

