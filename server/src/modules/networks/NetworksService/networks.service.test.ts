import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { NetworksService } from './networks.service';
import { Network, NetworkDocument } from '../schemas/NetworkSchema/network.schema';
import { CreateNetworkDto } from '../dto/CreateNetworkDto/create-network.dto';
import { UpdateNetworkDto } from '../dto/UpdateNetworkDto/update-network.dto';

describe('NetworksService', () => {
  let service: NetworksService;
  let model: Model<NetworkDocument>;

  const mockNetwork = {
    _id: '507f1f77bcf86cd799439011',
    name: 'Test Network',
    cidr: '192.168.1.0/24',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockNetworkModel = {
    find: jest.fn(),
    findById: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    deleteOne: jest.fn(),
    new: jest.fn().mockResolvedValue(mockNetwork),
    constructor: jest.fn().mockResolvedValue(mockNetwork),
    create: jest.fn(),
    exec: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NetworksService,
        {
          provide: getModelToken(Network.name),
          useValue: mockNetworkModel,
        },
      ],
    }).compile();

    service = module.get<NetworksService>(NetworksService);
    model = module.get<Model<NetworkDocument>>(getModelToken(Network.name));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of networks', async () => {
      const networks = [mockNetwork];
      mockNetworkModel.find.mockReturnValue({
        exec: jest.fn().mockResolvedValue(networks),
      });

      const result = await service.findAll();
      expect(result).toEqual(networks);
      expect(mockNetworkModel.find).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a network by id', async () => {
      mockNetworkModel.findById.mockReturnValue({
        exec: jest.fn().mockResolvedValue(mockNetwork),
      });

      const result = await service.findOne('507f1f77bcf86cd799439011');
      expect(result).toEqual(mockNetwork);
    });

    it('should throw NotFoundException if network not found', async () => {
      mockNetworkModel.findById.mockReturnValue({
        exec: jest.fn().mockResolvedValue(null),
      });

      await expect(service.findOne('invalid-id')).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create a new network', async () => {
      const createDto: CreateNetworkDto = {
        name: 'New Network',
        cidr: '10.0.0.0/8',
      };

      const savedNetwork = { ...mockNetwork, ...createDto };
      const networkInstance = {
        save: jest.fn().mockResolvedValue(savedNetwork),
      };

      mockNetworkModel.constructor = jest.fn().mockReturnValue(networkInstance);
      (model as any).mockImplementation((dto) => networkInstance);

      const result = await service.create(createDto);
      expect(result).toEqual(savedNetwork);
      expect(networkInstance.save).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('should update a network', async () => {
      const updateDto: UpdateNetworkDto = { name: 'Updated Network' };
      const updatedNetwork = { ...mockNetwork, ...updateDto };

      mockNetworkModel.findByIdAndUpdate.mockReturnValue({
        exec: jest.fn().mockResolvedValue(updatedNetwork),
      });

      const result = await service.update('507f1f77bcf86cd799439011', updateDto);
      expect(result).toEqual(updatedNetwork);
    });

    it('should throw NotFoundException if network not found', async () => {
      mockNetworkModel.findByIdAndUpdate.mockReturnValue({
        exec: jest.fn().mockResolvedValue(null),
      });

      await expect(
        service.update('invalid-id', { name: 'Updated' }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete a network', async () => {
      mockNetworkModel.deleteOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue({ deletedCount: 1 }),
      });

      await service.remove('507f1f77bcf86cd799439011');
      expect(mockNetworkModel.deleteOne).toHaveBeenCalled();
    });

    it('should throw NotFoundException if network not found', async () => {
      mockNetworkModel.deleteOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue({ deletedCount: 0 }),
      });

      await expect(service.remove('invalid-id')).rejects.toThrow(NotFoundException);
    });
  });
});

