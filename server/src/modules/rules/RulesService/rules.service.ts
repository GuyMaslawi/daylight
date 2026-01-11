import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Rule, RuleDocument } from '../schemas/RuleSchema/rule.schema';
import { CreateRuleDto } from '../dto/CreateRuleDto/create-rule.dto';
import { UpdateRuleDto } from '../dto/UpdateRuleDto/update-rule.dto';

@Injectable()
export class RulesService {
  constructor(@InjectModel(Rule.name) private ruleModel: Model<RuleDocument>) {}

  async findAll(networkId: string): Promise<Rule[]> {
    return this.ruleModel.find({ networkId: new Types.ObjectId(networkId) }).exec();
  }

  async findOne(networkId: string, id: string): Promise<Rule> {
    const rule = await this.ruleModel
      .findOne({
        _id: id,
        networkId: new Types.ObjectId(networkId),
      })
      .exec();
    if (!rule) {
      throw new NotFoundException(
        `Rule with ID ${id} not found in network ${networkId}`,
      );
    }
    return rule;
  }

  async create(networkId: string, createRuleDto: CreateRuleDto): Promise<Rule> {
    const deviceScope: any = {
      mode: createRuleDto.deviceScope.mode,
    };
    if (createRuleDto.deviceScope.deviceIds && Array.isArray(createRuleDto.deviceScope.deviceIds)) {
      deviceScope.deviceIds = createRuleDto.deviceScope.deviceIds.map(
        (id: string) => new Types.ObjectId(id),
      );
    }

    const rule = new this.ruleModel({
      ...createRuleDto,
      networkId: new Types.ObjectId(networkId),
      deviceScope,
    });
    return rule.save();
  }

  async update(
    networkId: string,
    id: string,
    updateRuleDto: UpdateRuleDto,
  ): Promise<Rule> {
    const update: any = { ...updateRuleDto };

    if (updateRuleDto.deviceScope) {
      const deviceScope: any = { ...updateRuleDto.deviceScope };
      if (deviceScope.deviceIds && Array.isArray(deviceScope.deviceIds)) {
        deviceScope.deviceIds = deviceScope.deviceIds.map(
          (deviceId: string) => new Types.ObjectId(deviceId),
        );
      }
      update.deviceScope = deviceScope;
    }

    const rule = await this.ruleModel
      .findOneAndUpdate(
        { _id: id, networkId: new Types.ObjectId(networkId) },
        update,
        { new: true },
      )
      .exec();

    if (!rule) {
      throw new NotFoundException(
        `Rule with ID ${id} not found in network ${networkId}`,
      );
    }
    return rule;
  }

  async toggle(networkId: string, id: string): Promise<Rule> {
    const rule = await this.findOne(networkId, id);
    const updated = await this.ruleModel
      .findByIdAndUpdate(
        id,
        { enabled: !rule.enabled },
        { new: true },
      )
      .exec();
    if (!updated) {
      throw new NotFoundException(
        `Rule with ID ${id} not found in network ${networkId}`,
      );
    }
    return updated;
  }

  async remove(networkId: string, id: string): Promise<void> {
    const result = await this.ruleModel
      .deleteOne({
        _id: id,
        networkId: new Types.ObjectId(networkId),
      })
      .exec();

    if (result.deletedCount === 0) {
      throw new NotFoundException(
        `Rule with ID ${id} not found in network ${networkId}`,
      );
    }
  }
}

