import React, { useCallback } from 'react';
import { Box, Chip } from '@mui/material';
import { Device } from '../../../../api/DevicesApi/devicesApi';
import { sx } from './DeviceSelector.sx';

interface DeviceSelectorProps {
  devices: Device[];
  selectedIds: string[];
  onToggle: (deviceId: string) => void;
}

export const DeviceSelector = React.memo<DeviceSelectorProps>(({
  devices,
  selectedIds,
  onToggle,
}) => {
  const handleClick = useCallback((deviceId: string) => {
    onToggle(deviceId);
  }, [onToggle]);

  return (
    <Box sx={sx.field}>
      <Box sx={sx.label}>Select Devices</Box>
      <Box sx={sx.devicesContainer}>
        {devices.map((device) => (
          <Chip
            key={device._id}
            label={`${device.ip}${device.hostname ? ` (${device.hostname})` : ''}`}
            onClick={() => handleClick(device._id)}
            color={selectedIds?.includes(device._id) ? 'primary' : 'default'}
            sx={sx.deviceChip}
          />
        ))}
      </Box>
    </Box>
  );
});

DeviceSelector.displayName = 'DeviceSelector';

