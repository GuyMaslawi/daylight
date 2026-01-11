import { Test, TestingModule } from '@nestjs/testing';
import { RulesController } from './rules.controller';
import { RulesService } from '../RulesService/rules.service';
import { CreateRuleDto } from '../dto/CreateRuleDto/create-rule.dto';
import { UpdateRuleDto } from '../dto/UpdateRuleDto/update-rule.dto';
import { RuleType, DeviceScopeMode } from '../schemas/RuleSchema/rule.schema';

describe('RulesController', () => {
  let controller: RulesController;
  let service: RulesService;

  const mockNetworkId = '507f1f77bcf86cd799439011';
  const mockRule = {
    _id: '507f1f77bcf86cd799439012',
    networkId: mockNetworkId,
    name: 'Test Rule',
    enabled: true,
    type: RuleType.DOMAIN,
    target: {
      domains: ['example.com'],
    },
    deviceScope: {
      mode: DeviceScopeMode.ALL_DEVICES,
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRulesService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    toggle: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RulesController],
      providers: [
        {
          provide: RulesService,
          useValue: mockRulesService,
        },
      ],
    }).compile();

    controller = module.get<RulesController>(RulesController);
    service = module.get<RulesService>(RulesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all rules', async () => {
      const rules = [mockRule];
      mockRulesService.findAll.mockResolvedValue(rules);

      const result = await controller.findAll(mockNetworkId);
      expect(result).toEqual(rules);
      expect(service.findAll).toHaveBeenCalledWith(mockNetworkId);
    });
  });

  describe('create', () => {
    it('should create a rule', async () => {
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

      mockRulesService.create.mockResolvedValue(mockRule);

      const result = await controller.create(mockNetworkId, createDto);
      expect(result).toEqual(mockRule);
      expect(service.create).toHaveBeenCalledWith(mockNetworkId, createDto);
    });
  });

  describe('toggle', () => {
    it('should toggle rule', async () => {
      const toggledRule = { ...mockRule, enabled: false };
      mockRulesService.toggle.mockResolvedValue(toggledRule);

      const result = await controller.toggle(mockNetworkId, mockRule._id.toString());
      expect(result).toEqual(toggledRule);
      expect(service.toggle).toHaveBeenCalledWith(mockNetworkId, mockRule._id.toString());
    });
  });

  describe('remove', () => {
    it('should delete a rule', async () => {
      mockRulesService.remove.mockResolvedValue(undefined);

      await controller.remove(mockNetworkId, mockRule._id.toString());
      expect(service.remove).toHaveBeenCalledWith(mockNetworkId, mockRule._id.toString());
    });
  });
});

