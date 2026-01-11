import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DeviceSelector } from './DeviceSelector';
import { Device } from '../../../../api/DevicesApi/devicesApi';
import { theme } from '../../../../shared/theme/Theme/theme';

const mockDevices: Device[] = [
  { _id: '1', networkId: 'n1', ip: '192.168.1.1', hostname: 'device1', tags: [] },
  { _id: '2', networkId: 'n1', ip: '192.168.1.2', tags: [] },
];

describe('DeviceSelector', () => {
  it('should render', () => {
    render(
      <ThemeProvider theme={theme}>
        <DeviceSelector
          devices={mockDevices}
          selectedIds={[]}
          onToggle={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Select Devices')).toBeInTheDocument();
  });
});

