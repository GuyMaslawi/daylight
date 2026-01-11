import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import { networksApi } from './networksApi';
import type { Network, CreateNetworkDto, UpdateNetworkDto } from './networksApi';

vi.mock('axios');
const mockedAxios = axios as any;

describe('networksApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getAll', () => {
    it('should fetch all networks', async () => {
      const mockNetworks: Network[] = [
        { _id: '1', name: 'Network 1', cidr: '192.168.1.0/24' },
        { _id: '2', name: 'Network 2' },
      ];

      mockedAxios.get.mockResolvedValue({ data: mockNetworks });

      const result = await networksApi.getAll();
      expect(result).toEqual(mockNetworks);
      expect(mockedAxios.get).toHaveBeenCalledWith('/api/networks');
    });
  });

  describe('create', () => {
    it('should create a network', async () => {
      const createDto: CreateNetworkDto = { name: 'New Network', cidr: '10.0.0.0/8' };
      const createdNetwork: Network = { _id: '3', ...createDto };

      mockedAxios.post.mockResolvedValue({ data: createdNetwork });

      const result = await networksApi.create(createDto);
      expect(result).toEqual(createdNetwork);
      expect(mockedAxios.post).toHaveBeenCalledWith('/api/networks', createDto);
    });
  });

  describe('update', () => {
    it('should update a network', async () => {
      const updateDto: UpdateNetworkDto = { name: 'Updated Network' };
      const updatedNetwork: Network = { _id: '1', name: 'Updated Network' };

      mockedAxios.patch.mockResolvedValue({ data: updatedNetwork });

      const result = await networksApi.update('1', updateDto);
      expect(result).toEqual(updatedNetwork);
      expect(mockedAxios.patch).toHaveBeenCalledWith('/api/networks/1', updateDto);
    });
  });

  describe('delete', () => {
    it('should delete a network', async () => {
      mockedAxios.delete.mockResolvedValue({});

      await networksApi.delete('1');
      expect(mockedAxios.delete).toHaveBeenCalledWith('/api/networks/1');
    });
  });
});

