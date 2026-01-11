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
import { RulesService } from '../RulesService/rules.service';
import { CreateRuleDto } from '../dto/CreateRuleDto/create-rule.dto';
import { UpdateRuleDto } from '../dto/UpdateRuleDto/update-rule.dto';
import { Rule } from '../schemas/RuleSchema/rule.schema';

@ApiTags('rules')
@Controller('networks/:networkId/rules')
export class RulesController {
  constructor(private readonly rulesService: RulesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all rules for a network' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiResponse({ status: 200, description: 'List of rules', type: [Rule] })
  async findAll(@Param('networkId') networkId: string): Promise<Rule[]> {
    return this.rulesService.findAll(networkId);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new blocking rule' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiResponse({ status: 201, description: 'Rule created', type: Rule })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(
    @Param('networkId') networkId: string,
    @Body() createRuleDto: CreateRuleDto,
  ): Promise<Rule> {
    return this.rulesService.create(networkId, createRuleDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a rule' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiParam({ name: 'id', description: 'Rule ID' })
  @ApiResponse({ status: 200, description: 'Rule updated', type: Rule })
  @ApiResponse({ status: 404, description: 'Rule not found' })
  async update(
    @Param('networkId') networkId: string,
    @Param('id') id: string,
    @Body() updateRuleDto: UpdateRuleDto,
  ): Promise<Rule> {
    return this.rulesService.update(networkId, id, updateRuleDto);
  }

  @Patch(':id/toggle')
  @ApiOperation({ summary: 'Toggle rule enabled/disabled state' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiParam({ name: 'id', description: 'Rule ID' })
  @ApiResponse({ status: 200, description: 'Rule toggled', type: Rule })
  @ApiResponse({ status: 404, description: 'Rule not found' })
  async toggle(
    @Param('networkId') networkId: string,
    @Param('id') id: string,
  ): Promise<Rule> {
    return this.rulesService.toggle(networkId, id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a rule' })
  @ApiParam({ name: 'networkId', description: 'Network ID' })
  @ApiParam({ name: 'id', description: 'Rule ID' })
  @ApiResponse({ status: 204, description: 'Rule deleted' })
  @ApiResponse({ status: 404, description: 'Rule not found' })
  async remove(
    @Param('networkId') networkId: string,
    @Param('id') id: string,
  ): Promise<void> {
    return this.rulesService.remove(networkId, id);
  }
}

