import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DeviceDialog } from './DeviceDialog';
import { useCreateDevice, useUpdateDevice } from '../../../api/DevicesApi/useDevices';
import { theme } from '../../../shared/theme/Theme/theme';

vi.mock('../../../api/DevicesApi/useDevices');

describe('DeviceDialog', () => {
  const mockCreateDevice = {
    mutateAsync: vi.fn().mockResolvedValue({}),
    isPending: false,
  };

  const mockUpdateDevice = {
    mutateAsync: vi.fn().mockResolvedValue({}),
    isPending: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useCreateDevice).mockReturnValue(mockCreateDevice as any);
    vi.mocked(useUpdateDevice).mockReturnValue(mockUpdateDevice as any);
  });

  it('should render create dialog', () => {
    render(
      <ThemeProvider theme={theme}>
        <DeviceDialog
          open={true}
          networkId="network1"
          onClose={vi.fn()}
          onSave={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Create Device')).toBeInTheDocument();
    expect(screen.getByLabelText('IP Address')).toBeInTheDocument();
  });

  it('should render edit dialog with device data', () => {
    const device = {
      _id: '1',
      networkId: 'network1',
      ip: '192.168.1.1',
      hostname: 'device1',
      mac: '00:11:22:33:44:55',
      vendor: 'Apple',
      os: 'macOS',
      tags: ['server'],
    };

    render(
      <ThemeProvider theme={theme}>
        <DeviceDialog
          open={true}
          networkId="network1"
          device={device as any}
          onClose={vi.fn()}
          onSave={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Edit Device')).toBeInTheDocument();
    expect(screen.getByDisplayValue('192.168.1.1')).toBeInTheDocument();
    expect(screen.getByDisplayValue('device1')).toBeInTheDocument();
  });

  it('should call onClose when cancel button is clicked', () => {
    const onClose = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <DeviceDialog
          open={true}
          networkId="network1"
          onClose={onClose}
          onSave={vi.fn()}
        />
      </ThemeProvider>,
    );

    const cancelButton = screen.getByText('Cancel');
    fireEvent.click(cancelButton);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

