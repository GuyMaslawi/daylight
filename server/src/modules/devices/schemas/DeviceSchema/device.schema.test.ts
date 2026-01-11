import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { Model } from 'mongoose';
import { Device, DeviceSchema } from './device.schema';

describe('DeviceSchema', () => {
  let model: Model<Device>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: getModelToken(Device.name),
          useValue: {
            new: jest.fn(),
            constructor: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            updateOne: jest.fn(),
            deleteOne: jest.fn(),
          },
        },
      ],
    }).compile();

    model = module.get<Model<Device>>(getModelToken(Device.name));
  });

  it('should be defined', () => {
    expect(model).toBeDefined();
  });

  it('should have networkId as required field', () => {
    const schema = DeviceSchema;
    expect(schema.path('networkId')).toBeDefined();
    expect(schema.path('networkId').isRequired).toBe(true);
  });

  it('should have ip as required field', () => {
    const schema = DeviceSchema;
    expect(schema.path('ip')).toBeDefined();
    expect(schema.path('ip').isRequired).toBe(true);
  });
});

