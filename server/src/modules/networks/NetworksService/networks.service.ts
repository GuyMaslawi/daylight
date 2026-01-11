import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Network, NetworkDocument } from '../schemas/NetworkSchema/network.schema';
import { CreateNetworkDto } from '../dto/CreateNetworkDto/create-network.dto';
import { UpdateNetworkDto } from '../dto/UpdateNetworkDto/update-network.dto';

@Injectable()
export class NetworksService {
  constructor(
    @InjectModel(Network.name) private networkModel: Model<NetworkDocument>,
  ) {}

  async findAll(): Promise<Network[]> {
    return this.networkModel.find().exec();
  }

  async findOne(id: string): Promise<Network> {
    const network = await this.networkModel.findById(id).exec();
    if (!network) {
      throw new NotFoundException(`Network with ID ${id} not found`);
    }
    return network;
  }

  async create(createNetworkDto: CreateNetworkDto): Promise<Network> {
    const network = new this.networkModel(createNetworkDto);
    return network.save();
  }

  async update(id: string, updateNetworkDto: UpdateNetworkDto): Promise<Network> {
    const network = await this.networkModel
      .findByIdAndUpdate(id, updateNetworkDto, { new: true })
      .exec();
    if (!network) {
      throw new NotFoundException(`Network with ID ${id} not found`);
    }
    return network;
  }

  async remove(id: string): Promise<void> {
    const result = await this.networkModel.deleteOne({ _id: id }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Network with ID ${id} not found`);
    }
  }
}

