import axios from 'axios';
import { BaseEntity } from '../../shared/types';

const API_BASE_URL = '/api';

export enum RuleType {
  DOMAIN = 'DOMAIN',
  SERVICE = 'SERVICE',
}

export enum Protocol {
  TCP = 'TCP',
  UDP = 'UDP',
  ANY = 'ANY',
}

export enum DeviceScopeMode {
  ALL_DEVICES = 'ALL_DEVICES',
  INCLUDE = 'INCLUDE',
}

export interface Rule extends BaseEntity {
  networkId: string;
  name: string;
  enabled: boolean;
  type: RuleType;
  target: {
    domains?: string[];
    ports?: number[];
    protocol?: Protocol;
  };
  deviceScope: {
    mode: DeviceScopeMode;
    deviceIds?: string[];
  };
  description?: string;
}

export interface CreateRuleDto {
  name: string;
  enabled?: boolean;
  type: RuleType;
  target: {
    domains?: string[];
    ports?: number[];
    protocol?: Protocol;
  };
  deviceScope: {
    mode: DeviceScopeMode;
    deviceIds?: string[];
  };
  description?: string;
}

export interface UpdateRuleDto {
  name?: string;
  enabled?: boolean;
  type?: RuleType;
  target?: {
    domains?: string[];
    ports?: number[];
    protocol?: Protocol;
  };
  deviceScope?: {
    mode?: DeviceScopeMode;
    deviceIds?: string[];
  };
  description?: string;
}

export const rulesApi = {
  getAll: async (networkId: string): Promise<Rule[]> => {
    const response = await axios.get<Rule[]>(`${API_BASE_URL}/networks/${networkId}/rules`);
    return response.data;
  },

  getById: async (networkId: string, id: string): Promise<Rule> => {
    const response = await axios.get<Rule>(
      `${API_BASE_URL}/networks/${networkId}/rules/${id}`,
    );
    return response.data;
  },

  create: async (networkId: string, data: CreateRuleDto): Promise<Rule> => {
    const response = await axios.post<Rule>(
      `${API_BASE_URL}/networks/${networkId}/rules`,
      data,
    );
    return response.data;
  },

  update: async (networkId: string, id: string, data: UpdateRuleDto): Promise<Rule> => {
    const response = await axios.patch<Rule>(
      `${API_BASE_URL}/networks/${networkId}/rules/${id}`,
      data,
    );
    return response.data;
  },

  toggle: async (networkId: string, id: string): Promise<Rule> => {
    const response = await axios.patch<Rule>(
      `${API_BASE_URL}/networks/${networkId}/rules/${id}/toggle`,
    );
    return response.data;
  },

  delete: async (networkId: string, id: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/networks/${networkId}/rules/${id}`);
  },
};

