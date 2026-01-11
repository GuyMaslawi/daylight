import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { NetworksService } from '../NetworksService/networks.service';
import { CreateNetworkDto } from '../dto/CreateNetworkDto/create-network.dto';
import { UpdateNetworkDto } from '../dto/UpdateNetworkDto/update-network.dto';
import { Network } from '../schemas/NetworkSchema/network.schema';

@ApiTags('networks')
@Controller('networks')
export class NetworksController {
  constructor(private readonly networksService: NetworksService) {}

  @Get()
  @ApiOperation({ summary: 'Get all networks' })
  @ApiResponse({ status: 200, description: 'List of networks', type: [Network] })
  async findAll(): Promise<Network[]> {
    return this.networksService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new network' })
  @ApiResponse({ status: 201, description: 'Network created', type: Network })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(@Body() createNetworkDto: CreateNetworkDto): Promise<Network> {
    return this.networksService.create(createNetworkDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a network' })
  @ApiParam({ name: 'id', description: 'Network ID' })
  @ApiResponse({ status: 200, description: 'Network updated', type: Network })
  @ApiResponse({ status: 404, description: 'Network not found' })
  async update(
    @Param('id') id: string,
    @Body() updateNetworkDto: UpdateNetworkDto,
  ): Promise<Network> {
    return this.networksService.update(id, updateNetworkDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a network' })
  @ApiParam({ name: 'id', description: 'Network ID' })
  @ApiResponse({ status: 204, description: 'Network deleted' })
  @ApiResponse({ status: 404, description: 'Network not found' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.networksService.remove(id);
  }
}

