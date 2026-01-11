import axios from 'axios';
import { BaseEntity, PaginatedResponse } from '../../shared/types';

const API_BASE_URL = '/api';

export interface Device extends BaseEntity {
  networkId: string;
  ip: string;
  hostname?: string;
  mac?: string;
  vendor?: string;
  os?: string;
  tags: string[];
  lastSeenAt?: string;
}

export interface QueryDevicesDto {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  vendor?: string;
  os?: string;
  tag?: string;
}

export interface CreateDeviceDto {
  networkId: string;
  ip: string;
  hostname?: string;
  mac?: string;
  vendor?: string;
  os?: string;
  tags?: string[];
  lastSeenAt?: string;
}

export const devicesApi = {
  getAll: async (
    networkId: string,
    query?: QueryDevicesDto,
  ): Promise<PaginatedResponse<Device>> => {
    const response = await axios.get<PaginatedResponse<Device>>(
      `${API_BASE_URL}/networks/${networkId}/devices`,
      { params: query },
    );
    return response.data;
  },

  getById: async (networkId: string, id: string): Promise<Device> => {
    const response = await axios.get<Device>(
      `${API_BASE_URL}/networks/${networkId}/devices/${id}`,
    );
    return response.data;
  },

  create: async (networkId: string, data: CreateDeviceDto): Promise<Device> => {
    const response = await axios.post<Device>(
      `${API_BASE_URL}/networks/${networkId}/devices`,
      { ...data, networkId },
    );
    return response.data;
  },

  createBulk: async (networkId: string, devices: CreateDeviceDto[]): Promise<Device[]> => {
    const response = await axios.post<Device[]>(
      `${API_BASE_URL}/networks/${networkId}/devices/bulk`,
      devices,
    );
    return response.data;
  },

  update: async (
    networkId: string,
    id: string,
    data: Partial<CreateDeviceDto>,
  ): Promise<Device> => {
    const response = await axios.patch<Device>(
      `${API_BASE_URL}/networks/${networkId}/devices/${id}`,
      data,
    );
    return response.data;
  },

  delete: async (networkId: string, id: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/networks/${networkId}/devices/${id}`);
  },
};

