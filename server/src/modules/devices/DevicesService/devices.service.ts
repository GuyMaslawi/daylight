import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Device, DeviceDocument } from '../schemas/DeviceSchema/device.schema';
import { CreateDeviceDto } from '../dto/CreateDeviceDto/create-device.dto';
import { QueryDevicesDto } from '../dto/QueryDevicesDto/query-devices.dto';
import {
  PaginationUtils,
  PaginatedResponse,
} from '../../../common/pagination/PaginationUtils/pagination.utils';

@Injectable()
export class DevicesService {
  constructor(
    @InjectModel(Device.name) private deviceModel: Model<DeviceDocument>,
  ) {}

  async findAll(
    networkId: string,
    queryDto: QueryDevicesDto,
  ): Promise<PaginatedResponse<Device>> {
    const { page, limit, skip } = PaginationUtils.parsePaginationOptions(
      queryDto.page,
      queryDto.limit,
    );

    const filter: any = { networkId: new Types.ObjectId(networkId) };

    if (queryDto.search) {
      const searchRegex = { $regex: queryDto.search, $options: 'i' };
      filter.$or = [
        { ip: searchRegex },
        { hostname: searchRegex },
        { mac: searchRegex },
        { vendor: searchRegex },
        { os: searchRegex },
      ];
    }

    if (queryDto.vendor) {
      filter.vendor = { $regex: queryDto.vendor, $options: 'i' };
    }

    if (queryDto.os) {
      filter.os = { $regex: queryDto.os, $options: 'i' };
    }

    if (queryDto.tag) {
      filter.tags = { $in: [queryDto.tag] };
    }

    const sort: any = {};
    if (queryDto.sortBy) {
      sort[queryDto.sortBy] = queryDto.sortOrder === 'desc' ? -1 : 1;
    } else {
      sort.createdAt = -1;
    }

    const [data, total] = await Promise.all([
      this.deviceModel.find(filter).sort(sort).skip(skip).limit(limit).exec(),
      this.deviceModel.countDocuments(filter).exec(),
    ]);

    return PaginationUtils.buildPaginatedResponse(data, total, page, limit);
  }

  async findOne(networkId: string, id: string): Promise<Device> {
    const device = await this.deviceModel
      .findOne({
        _id: id,
        networkId: new Types.ObjectId(networkId),
      })
      .exec();
    if (!device) {
      throw new NotFoundException(
        `Device with ID ${id} not found in network ${networkId}`,
      );
    }
    return device;
  }

  async create(createDeviceDto: CreateDeviceDto): Promise<Device> {
    const device = new this.deviceModel({
      ...createDeviceDto,
      networkId: new Types.ObjectId(createDeviceDto.networkId),
    });
    return device.save();
  }

  async createBulk(
    networkId: string,
    devices: CreateDeviceDto[],
  ): Promise<Device[]> {
    const devicesToInsert = devices.map((dto) => ({
      ...dto,
      networkId: new Types.ObjectId(networkId),
    }));
    const result = await this.deviceModel.insertMany(devicesToInsert);
    return result as Device[];
  }

  async update(
    networkId: string,
    id: string,
    updateDto: Partial<CreateDeviceDto>,
  ): Promise<Device> {
    const update: any = { ...updateDto };
    if (updateDto.networkId) {
      update.networkId = new Types.ObjectId(updateDto.networkId);
    }

    const device = await this.deviceModel
      .findOneAndUpdate(
        { _id: id, networkId: new Types.ObjectId(networkId) },
        update,
        { new: true },
      )
      .exec();

    if (!device) {
      throw new NotFoundException(
        `Device with ID ${id} not found in network ${networkId}`,
      );
    }
    return device;
  }

  async remove(networkId: string, id: string): Promise<void> {
    const result = await this.deviceModel
      .deleteOne({
        _id: id,
        networkId: new Types.ObjectId(networkId),
      })
      .exec();

    if (result.deletedCount === 0) {
      throw new NotFoundException(
        `Device with ID ${id} not found in network ${networkId}`,
      );
    }
  }
}

