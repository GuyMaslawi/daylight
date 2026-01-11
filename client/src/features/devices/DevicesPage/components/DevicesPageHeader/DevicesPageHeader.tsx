import React from 'react';
import { Box, Typography } from '@mui/material';
import { sx } from './DevicesPageHeader.sx';

interface DevicesPageHeaderProps {
  total: number;
  actions: React.ReactNode;
}

export const DevicesPageHeader = React.memo<DevicesPageHeaderProps>(({ total, actions }) => {
  return (
    <Box sx={sx.header}>
      <Typography variant="h5" sx={sx.title}>
        Devices ({total})
      </Typography>
      <Box sx={sx.actions}>
        {actions}
      </Box>
    </Box>
  );
});

DevicesPageHeader.displayName = 'DevicesPageHeader';

