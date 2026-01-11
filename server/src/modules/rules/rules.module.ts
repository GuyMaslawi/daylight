import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RulesController } from './RulesController/rules.controller';
import { RulesService } from './RulesService/rules.service';
import { Rule, RuleSchema } from './schemas/RuleSchema/rule.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Rule.name, schema: RuleSchema }]),
  ],
  controllers: [RulesController],
  providers: [RulesService],
  exports: [RulesService],
})
export class RulesModule {}

