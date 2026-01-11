import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NetworksModule } from './modules/networks/networks.module';
import { DevicesModule } from './modules/devices/devices.module';
import { RulesModule } from './modules/rules/rules.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/network-traffic-blocker',
      {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      },
    ),
    NetworksModule,
    DevicesModule,
    RulesModule,
  ],
})
export class AppModule {}

