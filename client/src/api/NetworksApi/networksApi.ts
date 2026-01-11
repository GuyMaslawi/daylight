import axios from 'axios';
import { BaseEntity } from '../../shared/types';

const API_BASE_URL = '/api';

export interface Network extends BaseEntity {
  name: string;
  cidr?: string;
}

export interface CreateNetworkDto {
  name: string;
  cidr?: string;
}

export interface UpdateNetworkDto {
  name?: string;
  cidr?: string;
}

export const networksApi = {
  getAll: async (): Promise<Network[]> => {
    const response = await axios.get<Network[]>(`${API_BASE_URL}/networks`);
    return response.data;
  },

  getById: async (id: string): Promise<Network> => {
    const response = await axios.get<Network>(`${API_BASE_URL}/networks/${id}`);
    return response.data;
  },

  create: async (data: CreateNetworkDto): Promise<Network> => {
    const response = await axios.post<Network>(`${API_BASE_URL}/networks`, data);
    return response.data;
  },

  update: async (id: string, data: UpdateNetworkDto): Promise<Network> => {
    const response = await axios.patch<Network>(`${API_BASE_URL}/networks/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/networks/${id}`);
  },
};

