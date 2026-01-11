import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Network } from '../modules/networks/schemas/NetworkSchema/network.schema';
import { Device } from '../modules/devices/schemas/DeviceSchema/device.schema';
import { Rule, RuleType, DeviceScopeMode, Protocol } from '../modules/rules/schemas/RuleSchema/rule.schema';
import { Types } from 'mongoose';

const vendors = ['Apple', 'Samsung', 'Dell', 'HP', 'Lenovo', 'Microsoft', 'Google', 'Cisco', 'TP-Link', 'Netgear'];
const osOptions = ['Windows 10', 'Windows 11', 'macOS', 'iOS', 'Android', 'Ubuntu', 'Debian', 'CentOS', 'RHEL', 'FreeBSD'];
const tagsOptions = ['server', 'workstation', 'mobile', 'laptop', 'desktop', 'router', 'switch', 'printer', 'iot', 'guest'];

function generateRandomIP(): string {
  return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 254) + 1}`;
}

function generateRandomMAC(): string {
  return Array.from({ length: 6 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':');
}

function generateRandomHostname(networkName: string, index: number): string {
  const prefixes = ['PC', 'LAPTOP', 'SERVER', 'MOBILE', 'ROUTER', 'SWITCH'];
  return `${networkName.toLowerCase().replace(/\s+/g, '-')}-${prefixes[Math.floor(Math.random() * prefixes.length)]}-${index}`;
}

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  const networkModel = app.get<Model<Network>>(getModelToken(Network.name));
  const deviceModel = app.get<Model<Device>>(getModelToken(Device.name));
  const ruleModel = app.get<Model<Rule>>(getModelToken(Rule.name));

  // Clear existing data
  await ruleModel.deleteMany({});
  await deviceModel.deleteMany({});
  await networkModel.deleteMany({});

  console.log('Creating networks...');
  const networks = await networkModel.insertMany([
    { name: 'Corporate Network', cidr: '192.168.1.0/24' },
    { name: 'Guest Network', cidr: '192.168.2.0/24' },
    { name: 'IoT Network', cidr: '192.168.3.0/24' },
  ]);

  console.log(`Created ${networks.length} networks`);

  // Create devices for each network
  const devicesToInsert: any[] = [];
  
  for (const network of networks) {
    const deviceCount = network.name === 'Corporate Network' ? 100 : 50;
    
    for (let i = 0; i < deviceCount; i++) {
      const hostname = generateRandomHostname(network.name, i + 1);
      const device = {
        networkId: network._id,
        ip: generateRandomIP(),
        hostname,
        mac: generateRandomMAC(),
        vendor: vendors[Math.floor(Math.random() * vendors.length)],
        os: osOptions[Math.floor(Math.random() * osOptions.length)],
        tags: Array.from({ length: Math.floor(Math.random() * 3) + 1 }, () => 
          tagsOptions[Math.floor(Math.random() * tagsOptions.length)]
        ),
        lastSeenAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      };
      devicesToInsert.push(device);
    }
  }

  console.log(`Creating ${devicesToInsert.length} devices...`);
  const insertedDevices = await deviceModel.insertMany(devicesToInsert);
  console.log(`Created ${insertedDevices.length} devices`);

  // Create rules for each network
  const rulesToInsert: any[] = [];

  for (const network of networks) {
    const networkDevices = insertedDevices.filter(d => d.networkId.toString() === network._id.toString());
    
    // Domain blocking rule
    rulesToInsert.push({
      networkId: network._id,
      name: `Block Social Media - ${network.name}`,
      enabled: network.name === 'Corporate Network',
      type: RuleType.DOMAIN,
      target: {
        domains: ['facebook.com', 'twitter.com', 'instagram.com', 'tiktok.com'],
      },
      deviceScope: {
        mode: DeviceScopeMode.ALL_DEVICES,
        deviceIds: [],
      },
      description: `Blocks social media domains for ${network.name}`,
    });

    // Service blocking rule
    rulesToInsert.push({
      networkId: network._id,
      name: `Block P2P Ports - ${network.name}`,
      enabled: true,
      type: RuleType.SERVICE,
      target: {
        ports: [6881, 6882, 6883, 6884, 6885],
        protocol: Protocol.TCP,
      },
      deviceScope: {
        mode: DeviceScopeMode.ALL_DEVICES,
        deviceIds: [],
      },
      description: `Blocks P2P/BitTorrent ports for ${network.name}`,
    });

    // Device-specific rule (if we have devices)
    if (networkDevices.length > 0) {
      const selectedDevices = networkDevices.slice(0, Math.min(5, networkDevices.length));
      rulesToInsert.push({
        networkId: network._id,
        name: `Block HTTP for Selected Devices - ${network.name}`,
        enabled: true,
        type: RuleType.SERVICE,
        target: {
          ports: [80, 8080],
          protocol: Protocol.TCP,
        },
        deviceScope: {
          mode: DeviceScopeMode.INCLUDE,
          deviceIds: selectedDevices.map(d => d._id),
        },
        description: `Blocks HTTP ports for selected devices in ${network.name}`,
      });
    }

    // Guest network specific rule
    if (network.name === 'Guest Network') {
      rulesToInsert.push({
        networkId: network._id,
        name: 'Block Internal Network Access',
        enabled: true,
        type: RuleType.DOMAIN,
        target: {
          domains: ['internal.company.com', 'intranet.company.com'],
        },
        deviceScope: {
          mode: DeviceScopeMode.ALL_DEVICES,
          deviceIds: [],
        },
        description: 'Prevents guest network from accessing internal resources',
      });
    }
  }

  console.log(`Creating ${rulesToInsert.length} rules...`);
  const insertedRules = await ruleModel.insertMany(rulesToInsert);
  console.log(`Created ${insertedRules.length} rules`);

  console.log('\nSeed completed successfully!');
  console.log(`Networks: ${networks.length}`);
  console.log(`Devices: ${insertedDevices.length}`);
  console.log(`Rules: ${insertedRules.length}`);

  await app.close();
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});

