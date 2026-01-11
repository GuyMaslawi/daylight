import React, { useCallback } from 'react';
import { Box, TextField, MenuItem, Button } from '@mui/material';
import { QueryDevicesDto } from '../../../api/DevicesApi/devicesApi';
import { sx } from './DeviceFilters.sx';

interface DeviceFiltersProps {
  filters: QueryDevicesDto;
  onChange: (filters: QueryDevicesDto) => void;
  onReset: () => void;
}

export const DeviceFilters: React.FC<DeviceFiltersProps> = React.memo(({ filters, onChange, onReset }) => {
  const handleChange = (field: keyof QueryDevicesDto) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    onChange({
      ...filters,
      [field]: event.target.value || undefined,
    });
  };

  return (
    <Box sx={sx.container}>
      <TextField
        label="Search"
        value={filters.search || ''}
        onChange={handleChange('search')}
        placeholder="Search by IP, hostname, MAC, vendor, OS..."
        fullWidth
        sx={sx.searchField}
        size="small"
      />
      <TextField
        label="Vendor"
        value={filters.vendor || ''}
        onChange={handleChange('vendor')}
        select
        sx={sx.filterField}
        size="small"
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Apple">Apple</MenuItem>
        <MenuItem value="Samsung">Samsung</MenuItem>
        <MenuItem value="Dell">Dell</MenuItem>
        <MenuItem value="HP">HP</MenuItem>
        <MenuItem value="Lenovo">Lenovo</MenuItem>
      </TextField>
      <TextField
        label="OS"
        value={filters.os || ''}
        onChange={handleChange('os')}
        select
        sx={sx.filterField}
        size="small"
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Windows">Windows</MenuItem>
        <MenuItem value="macOS">macOS</MenuItem>
        <MenuItem value="iOS">iOS</MenuItem>
        <MenuItem value="Android">Android</MenuItem>
        <MenuItem value="Linux">Linux</MenuItem>
      </TextField>
      <Button
        variant="outlined"
        onClick={onReset}
        sx={sx.resetButton}
        size="small"
      >
        Reset
      </Button>
    </Box>
  );
});

DeviceFilters.displayName = 'DeviceFilters';

