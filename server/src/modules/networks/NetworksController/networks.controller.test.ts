import { Test, TestingModule } from '@nestjs/testing';
import { NetworksController } from './networks.controller';
import { NetworksService } from '../NetworksService/networks.service';
import { CreateNetworkDto } from '../dto/CreateNetworkDto/create-network.dto';
import { UpdateNetworkDto } from '../dto/UpdateNetworkDto/update-network.dto';

describe('NetworksController', () => {
  let controller: NetworksController;
  let service: NetworksService;

  const mockNetwork = {
    _id: '507f1f77bcf86cd799439011',
    name: 'Test Network',
    cidr: '192.168.1.0/24',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockNetworksService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NetworksController],
      providers: [
        {
          provide: NetworksService,
          useValue: mockNetworksService,
        },
      ],
    }).compile();

    controller = module.get<NetworksController>(NetworksController);
    service = module.get<NetworksService>(NetworksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of networks', async () => {
      const networks = [mockNetwork];
      mockNetworksService.findAll.mockResolvedValue(networks);

      const result = await controller.findAll();
      expect(result).toEqual(networks);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('create', () => {
    it('should create a new network', async () => {
      const createDto: CreateNetworkDto = {
        name: 'New Network',
        cidr: '10.0.0.0/8',
      };

      mockNetworksService.create.mockResolvedValue(mockNetwork);

      const result = await controller.create(createDto);
      expect(result).toEqual(mockNetwork);
      expect(service.create).toHaveBeenCalledWith(createDto);
    });
  });

  describe('update', () => {
    it('should update a network', async () => {
      const updateDto: UpdateNetworkDto = { name: 'Updated Network' };
      const updatedNetwork = { ...mockNetwork, ...updateDto };

      mockNetworksService.update.mockResolvedValue(updatedNetwork);

      const result = await controller.update('507f1f77bcf86cd799439011', updateDto);
      expect(result).toEqual(updatedNetwork);
      expect(service.update).toHaveBeenCalledWith('507f1f77bcf86cd799439011', updateDto);
    });
  });

  describe('remove', () => {
    it('should delete a network', async () => {
      mockNetworksService.remove.mockResolvedValue(undefined);

      await controller.remove('507f1f77bcf86cd799439011');
      expect(service.remove).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
    });
  });
});

