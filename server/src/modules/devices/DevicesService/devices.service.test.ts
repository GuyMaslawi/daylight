import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { Types } from 'mongoose';
import { DevicesService } from './devices.service';
import { Device, DeviceDocument } from '../schemas/DeviceSchema/device.schema';
import { CreateDeviceDto } from '../dto/CreateDeviceDto/create-device.dto';
import { QueryDevicesDto } from '../dto/QueryDevicesDto/query-devices.dto';

describe('DevicesService', () => {
  let service: DevicesService;
  let model: Model<DeviceDocument>;

  const mockNetworkId = '507f1f77bcf86cd799439011';
  const mockDevice = {
    _id: '507f1f77bcf86cd799439012',
    networkId: new Types.ObjectId(mockNetworkId),
    ip: '192.168.1.1',
    hostname: 'device1',
    mac: '00:11:22:33:44:55',
    vendor: 'Apple',
    os: 'iOS',
    tags: ['mobile'],
    lastSeenAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockDeviceModel = {
    find: jest.fn(),
    findOne: jest.fn(),
    findOneAndUpdate: jest.fn(),
    deleteOne: jest.fn(),
    countDocuments: jest.fn(),
    insertMany: jest.fn(),
    new: jest.fn(),
    constructor: jest.fn(),
    create: jest.fn(),
    exec: jest.fn(),
    sort: jest.fn(),
    skip: jest.fn(),
    limit: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DevicesService,
        {
          provide: getModelToken(Device.name),
          useValue: mockDeviceModel,
        },
      ],
    }).compile();

    service = module.get<DevicesService>(DevicesService);
    model = module.get<Model<DeviceDocument>>(getModelToken(Device.name));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return paginated devices', async () => {
      const queryDto: QueryDevicesDto = { page: 1, limit: 20 };
      const devices = [mockDevice];

      const findChain = {
        sort: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        exec: jest.fn().mockResolvedValue(devices),
      };

      mockDeviceModel.find.mockReturnValue(findChain);
      mockDeviceModel.countDocuments.mockReturnValue({
        exec: jest.fn().mockResolvedValue(1),
      });

      const result = await service.findAll(mockNetworkId, queryDto);
      expect(result.data).toEqual(devices);
      expect(result.total).toBe(1);
      expect(result.page).toBe(1);
      expect(result.limit).toBe(20);
    });

    it('should filter by search', async () => {
      const queryDto: QueryDevicesDto = { search: 'test' };
      const findChain = {
        sort: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        exec: jest.fn().mockResolvedValue([]),
      };

      mockDeviceModel.find.mockReturnValue(findChain);
      mockDeviceModel.countDocuments.mockReturnValue({
        exec: jest.fn().mockResolvedValue(0),
      });

      await service.findAll(mockNetworkId, queryDto);
      expect(mockDeviceModel.find).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a device', async () => {
      mockDeviceModel.findOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue(mockDevice),
      });

      const result = await service.findOne(mockNetworkId, mockDevice._id.toString());
      expect(result).toEqual(mockDevice);
    });

    it('should throw NotFoundException if device not found', async () => {
      mockDeviceModel.findOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue(null),
      });

      await expect(service.findOne(mockNetworkId, 'invalid-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('create', () => {
    it('should create a device', async () => {
      const createDto: CreateDeviceDto = {
        networkId: mockNetworkId,
        ip: '192.168.1.2',
        hostname: 'device2',
      };

      const deviceInstance = {
        save: jest.fn().mockResolvedValue({ ...mockDevice, ...createDto }),
      };

      (model as any).mockImplementation(() => deviceInstance);
      mockDeviceModel.constructor = jest.fn().mockReturnValue(deviceInstance);
      (model as any) = jest.fn(() => deviceInstance);

      const result = await service.create(createDto);
      expect(deviceInstance.save).toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should delete a device', async () => {
      mockDeviceModel.deleteOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue({ deletedCount: 1 }),
      });

      await service.remove(mockNetworkId, mockDevice._id.toString());
      expect(mockDeviceModel.deleteOne).toHaveBeenCalled();
    });

    it('should throw NotFoundException if device not found', async () => {
      mockDeviceModel.deleteOne.mockReturnValue({
        exec: jest.fn().mockResolvedValue({ deletedCount: 0 }),
      });

      await expect(service.remove(mockNetworkId, 'invalid-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});

