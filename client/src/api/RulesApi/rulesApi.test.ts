import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import { rulesApi, RuleType, DeviceScopeMode, Protocol } from './rulesApi';
import type { Rule, CreateRuleDto, UpdateRuleDto } from './rulesApi';

vi.mock('axios');
const mockedAxios = axios as any;

describe('rulesApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getAll', () => {
    it('should fetch all rules', async () => {
      const networkId = 'network1';
      const mockRules: Rule[] = [
        {
          _id: '1',
          networkId,
          name: 'Block Social Media',
          enabled: true,
          type: RuleType.DOMAIN,
          target: { domains: ['facebook.com'] },
          deviceScope: { mode: DeviceScopeMode.ALL_DEVICES },
        },
      ];

      mockedAxios.get.mockResolvedValue({ data: mockRules });

      const result = await rulesApi.getAll(networkId);
      expect(result).toEqual(mockRules);
      expect(mockedAxios.get).toHaveBeenCalledWith(`/api/networks/${networkId}/rules`);
    });
  });

  describe('create', () => {
    it('should create a domain rule', async () => {
      const networkId = 'network1';
      const createDto: CreateRuleDto = {
        name: 'Block Social Media',
        enabled: true,
        type: RuleType.DOMAIN,
        target: { domains: ['facebook.com', 'twitter.com'] },
        deviceScope: { mode: DeviceScopeMode.ALL_DEVICES },
      };

      const createdRule: Rule = { _id: '2', networkId, ...createDto };

      mockedAxios.post.mockResolvedValue({ data: createdRule });

      const result = await rulesApi.create(networkId, createDto);
      expect(result).toEqual(createdRule);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        `/api/networks/${networkId}/rules`,
        createDto,
      );
    });
  });

  describe('toggle', () => {
    it('should toggle rule enabled state', async () => {
      const networkId = 'network1';
      const ruleId = 'rule1';
      const toggledRule: Rule = {
        _id: ruleId,
        networkId,
        name: 'Test Rule',
        enabled: false,
        type: RuleType.DOMAIN,
        target: { domains: ['example.com'] },
        deviceScope: { mode: DeviceScopeMode.ALL_DEVICES },
      };

      mockedAxios.patch.mockResolvedValue({ data: toggledRule });

      const result = await rulesApi.toggle(networkId, ruleId);
      expect(result).toEqual(toggledRule);
      expect(mockedAxios.patch).toHaveBeenCalledWith(
        `/api/networks/${networkId}/rules/${ruleId}/toggle`,
      );
    });
  });
});

