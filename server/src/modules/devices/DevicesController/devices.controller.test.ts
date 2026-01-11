import { Test, TestingModule } from '@nestjs/testing';
import { DevicesController } from './devices.controller';
import { DevicesService } from '../DevicesService/devices.service';
import { CreateDeviceDto } from '../dto/CreateDeviceDto/create-device.dto';
import { QueryDevicesDto } from '../dto/QueryDevicesDto/query-devices.dto';
import { PaginatedResponse } from '../../../common/pagination/PaginationUtils/pagination.utils';

describe('DevicesController', () => {
  let controller: DevicesController;
  let service: DevicesService;

  const mockNetworkId = '507f1f77bcf86cd799439011';
  const mockDevice = {
    _id: '507f1f77bcf86cd799439012',
    networkId: mockNetworkId,
    ip: '192.168.1.1',
    hostname: 'device1',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockPaginatedResponse: PaginatedResponse<any> = {
    data: [mockDevice],
    total: 1,
    page: 1,
    limit: 20,
    totalPages: 1,
  };

  const mockDevicesService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    createBulk: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DevicesController],
      providers: [
        {
          provide: DevicesService,
          useValue: mockDevicesService,
        },
      ],
    }).compile();

    controller = module.get<DevicesController>(DevicesController);
    service = module.get<DevicesService>(DevicesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return paginated devices', async () => {
      const queryDto: QueryDevicesDto = { page: 1, limit: 20 };
      mockDevicesService.findAll.mockResolvedValue(mockPaginatedResponse);

      const result = await controller.findAll(mockNetworkId, queryDto);
      expect(result).toEqual(mockPaginatedResponse);
      expect(service.findAll).toHaveBeenCalledWith(mockNetworkId, queryDto);
    });
  });

  describe('create', () => {
    it('should create a device', async () => {
      const createDto: CreateDeviceDto = {
        networkId: mockNetworkId,
        ip: '192.168.1.2',
      };

      mockDevicesService.create.mockResolvedValue(mockDevice);

      const result = await controller.create(mockNetworkId, createDto);
      expect(result).toEqual(mockDevice);
      expect(service.create).toHaveBeenCalledWith({ ...createDto, networkId: mockNetworkId });
    });
  });

  describe('remove', () => {
    it('should delete a device', async () => {
      mockDevicesService.remove.mockResolvedValue(undefined);

      await controller.remove(mockNetworkId, mockDevice._id.toString());
      expect(service.remove).toHaveBeenCalledWith(mockNetworkId, mockDevice._id.toString());
    });
  });
});

