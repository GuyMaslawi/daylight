import React, { useEffect, useCallback } from 'react';
import { FormControl, InputLabel, Select, MenuItem, SelectChangeEvent, CircularProgress, Box } from '@mui/material';
import { useNetworks } from '../../../api/NetworksApi/useNetworks';
import { sx } from './NetworkSelector.sx';

interface NetworkSelectorProps {
  value: string | null;
  onChange: (networkId: string | null) => void;
}

export const NetworkSelector: React.FC<NetworkSelectorProps> = React.memo(({ value, onChange }) => {
  const { data: networks = [], isLoading: loading, error } = useNetworks();

  useEffect(() => {
    if (networks.length > 0 && !value) {
      onChange(networks[0]._id);
    }
  }, [networks, value, onChange]);

  const handleChange = useCallback((event: SelectChangeEvent<string>) => {
    const networkId = event.target.value;
    onChange(networkId === '' ? null : networkId);
  }, [onChange]);

  if (loading) {
    return (
      <Box sx={sx.loading}>
        <CircularProgress size={20} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={sx.error}>
        Failed to load networks
      </Box>
    );
  }

  return (
    <FormControl fullWidth sx={sx.formControl}>
      <InputLabel id="network-select-label">Network</InputLabel>
      <Select
        labelId="network-select-label"
        id="network-select"
        value={value || ''}
        label="Network"
        onChange={handleChange}
        sx={sx.select}
      >
        {networks.map((network) => (
          <MenuItem key={network._id} value={network._id} sx={sx.menuItem}>
            {network.name} {network.cidr && `(${network.cidr})`}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
});

NetworkSelector.displayName = 'NetworkSelector';

