import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { Model } from 'mongoose';
import { Network, NetworkSchema } from './network.schema';

describe('NetworkSchema', () => {
  let model: Model<Network>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: getModelToken(Network.name),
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

    model = module.get<Model<Network>>(getModelToken(Network.name));
  });

  it('should be defined', () => {
    expect(model).toBeDefined();
  });

  it('should have name as required field', () => {
    const schema = NetworkSchema;
    expect(schema.path('name')).toBeDefined();
    expect(schema.path('name').isRequired).toBe(true);
  });
});

