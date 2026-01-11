import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { Types } from 'mongoose';
import { RulesService } from './rules.service';
import { Rule, RuleDocument, RuleType, DeviceScopeMode, Protocol } from '../schemas/RuleSchema/rule.schema';
import { CreateRuleDto } from '../dto/CreateRuleDto/create-rule.dto';
import { UpdateRuleDto } from '../dto/UpdateRuleDto/update-rule.dto';

describe('RulesService', () => {
  let service: RulesService;
  let model: Model<RuleDocument>;

  const mockNetworkId = '507f1f77bcf86cd799439011';
  const mockRule = {
    _id: '507f1f77bcf86cd799439012',
    networkId: new Types.ObjectId(mockNetworkId),
    name: 'Test Rule',
    enabled: true,
    type: RuleType.DOMAIN,
    target: {
      domains: ['example.com'],
    },
    deviceScope: {
      mode: DeviceScopeMode.ALL_DEVICES,
      deviceIds: [],
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRuleModel = {
    find: jest.fn(),
    findOne: jest.fn(),
    findOneAndUpdate: jest.fn(),
    deleteOne: jest.fn(),
    new: jest.fn(),
    constructor: jest.fn(),
    create: jest.fn(),
    exec: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RulesService,
        {
          provide: getModelToken(Rule.name),
          useValue: mockRuleModel,
        },
      ],
    }).compile();

    service = module.get<RulesService>(RulesService);
    model = module.get<Model<RuleDocument>>(getModelToken(Rule.name));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all rules for network', async () => {
      const rules = [mockRule];
      mockRuleModel.find.mockReturnValue({
        exec: jest.fn().mockResolvedValue(rules),
      });

      const result = await service.findAll(mockNetworkId);
      expect(result).toEqual(rules);
      expect(mockRuleModel.find).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a rule', async () => {
      mockRuleModel.findOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue(mockRule),
      });

      const result = await service.findOne(mockNetworkId, mockRule._id.toString());
      expect(result).toEqual(mockRule);
    });

    it('should throw NotFoundException if rule not found', async () => {
      mockRuleModel.findOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue(null),
      });

      await expect(service.findOne(mockNetworkId, 'invalid-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('create', () => {
    it('should create a domain rule', async () => {
      const createDto: CreateRuleDto = {
        name: 'Block Social Media',
        enabled: true,
        type: RuleType.DOMAIN,
        target: {
          domains: ['facebook.com'],
        },
        deviceScope: {
          mode: DeviceScopeMode.ALL_DEVICES,
        },
      };

      const ruleInstance = {
        save: jest.fn().mockResolvedValue({ ...mockRule, ...createDto }),
      };

      (model as any).mockImplementation(() => ruleInstance);
      mockRuleModel.constructor = jest.fn().mockReturnValue(ruleInstance);
      (model as any) = jest.fn(() => ruleInstance);

      const result = await service.create(mockNetworkId, createDto);
      expect(ruleInstance.save).toHaveBeenCalled();
    });
  });

  describe('toggle', () => {
    it('should toggle rule enabled state', async () => {
      const enabledRule = { ...mockRule, enabled: true };
      const disabledRule = { ...mockRule, enabled: false, save: jest.fn().mockResolvedValue({ ...mockRule, enabled: false }) };

      mockRuleModel.findOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue(enabledRule),
      });

      (enabledRule as any).save = jest.fn().mockResolvedValue(disabledRule);

      const result = await service.toggle(mockNetworkId, mockRule._id.toString());
      expect(result.enabled).toBe(false);
    });
  });

  describe('remove', () => {
    it('should delete a rule', async () => {
      mockRuleModel.deleteOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue({ deletedCount: 1 }),
      });

      await service.remove(mockNetworkId, mockRule._id.toString());
      expect(mockRuleModel.deleteOne).toHaveBeenCalled();
    });

    it('should throw NotFoundException if rule not found', async () => {
      mockRuleModel.deleteOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue({ deletedCount: 0 }),
      });

      await expect(service.remove(mockNetworkId, 'invalid-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});

