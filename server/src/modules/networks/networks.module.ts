import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NetworksController } from './NetworksController/networks.controller';
import { NetworksService } from './NetworksService/networks.service';
import { Network, NetworkSchema } from './schemas/NetworkSchema/network.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Network.name, schema: NetworkSchema }]),
  ],
  controllers: [NetworksController],
  providers: [NetworksService],
  exports: [NetworksService],
})
export class NetworksModule {}

