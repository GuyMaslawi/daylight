import { Device, CreateDeviceDto } from '../../../api/DevicesApi/devicesApi';
import { DeviceFormData } from './DeviceDialog.schema';

export const mapDeviceToFormData = (device?: Device): DeviceFormData => ({
  ip: device?.ip || '',
  hostname: device?.hostname || '',
  mac: device?.mac || '',
  vendor: device?.vendor || '',
  os: device?.os || '',
  tags: device?.tags || [],
});

export const mapFormDataToCreateDto = (
  networkId: string,
  data: DeviceFormData,
): CreateDeviceDto => ({
  networkId,
  ip: data.ip.trim(),
  hostname: data.hostname?.trim() || undefined,
  mac: data.mac?.trim() || undefined,
  vendor: data.vendor?.trim() || undefined,
  os: data.os?.trim() || undefined,
  tags: data.tags.length > 0 ? data.tags : undefined,
});

