import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  ParseArrayPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { DevicesService } from '../DevicesService/devices.service';
import { CreateDeviceDto } from '../dto/CreateDeviceDto/create-device.dto';
import { QueryDevicesDto } from '../dto/QueryDevicesDto/query-devices.dto';
import { Device } from '../schemas/DeviceSchema/device.schema';
import { PaginatedResponse } from '../../../common/pagination/PaginationUtils/pagination.utils';

@ApiTags('devices')
@Controller('networks/:networkId/devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @Get()
  @ApiOperation({ summary: 'Get paginated devices for a network' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiResponse({ status: 200, description: 'Paginated list of devices' })
  async findAll(
    @Param('networkId') networkId: string,
    @Query() queryDto: QueryDevicesDto,
  ): Promise<PaginatedResponse<Device>> {
    return this.devicesService.findAll(networkId, queryDto);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new device' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiResponse({ status: 201, description: 'Device created', type: Device })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Param('networkId') networkId: string,
    @Body() createDeviceDto: CreateDeviceDto,
  ): Promise<Device> {
    return this.devicesService.create({
      ...createDeviceDto,
      networkId,
    });
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create multiple devices' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiResponse({ status: 201, description: 'Devices created', type: [Device] })
  async createBulk(
    @Param('networkId') networkId: string,
    @Body(new ParseArrayPipe({ items: CreateDeviceDto })) devices: CreateDeviceDto[],
  ): Promise<Device[]> {
    return this.devicesService.createBulk(networkId, devices);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a device' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiParam({ name: 'id', description: 'Device ID' })
  @ApiResponse({ status: 200, description: 'Device updated', type: Device })
  @ApiResponse({ status: 404, description: 'Device not found' })
  async update(
    @Param('networkId') networkId: string,
    @Param('id') id: string,
    @Body() updateDto: Partial<CreateDeviceDto>,
  ): Promise<Device> {
    return this.devicesService.update(networkId, id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a device' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiParam({ name: 'id', description: 'Device ID' })
  @ApiResponse({ status: 204, description: 'Device deleted' })
  @ApiResponse({ status: 404, description: 'Device not found' })
  async remove(
    @Param('networkId') networkId: string,
    @Param('id') id: string,
  ): Promise<void> {
    return this.devicesService.remove(networkId, id);
  }
}

