import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import { devicesApi } from './devicesApi';
import type { Device, CreateDeviceDto, QueryDevicesDto } from './devicesApi';

vi.mock('axios');
const mockedAxios = axios as any;

describe('devicesApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getAll', () => {
    it('should fetch paginated devices', async () => {
      const networkId = 'network1';
      const query: QueryDevicesDto = { page: 1, limit: 20 };
      const mockResponse = {
        data: [{ _id: '1', networkId, ip: '192.168.1.1' }],
        total: 1,
        page: 1,
        limit: 20,
        totalPages: 1,
      };

      mockedAxios.get.mockResolvedValue({ data: mockResponse });

      const result = await devicesApi.getAll(networkId, query);
      expect(result).toEqual(mockResponse);
      expect(mockedAxios.get).toHaveBeenCalledWith(
        `/api/networks/${networkId}/devices`,
        { params: query },
      );
    });
  });

  describe('create', () => {
    it('should create a device', async () => {
      const networkId = 'network1';
      const createDto: CreateDeviceDto = {
        networkId,
        ip: '192.168.1.2',
        hostname: 'device1',
      };
      const createdDevice: Device = { _id: '2', ...createDto, tags: [] };

      mockedAxios.post.mockResolvedValue({ data: createdDevice });

      const result = await devicesApi.create(networkId, createDto);
      expect(result).toEqual(createdDevice);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        `/api/networks/${networkId}/devices`,
        { ...createDto, networkId },
      );
    });
  });

  describe('delete', () => {
    it('should delete a device', async () => {
      const networkId = 'network1';
      const deviceId = 'device1';

      mockedAxios.delete.mockResolvedValue({});

      await devicesApi.delete(networkId, deviceId);
      expect(mockedAxios.delete).toHaveBeenCalledWith(
        `/api/networks/${networkId}/devices/${deviceId}`,
      );
    });
  });
});

