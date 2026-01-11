import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DevicesPage } from './DevicesPage';
import { devicesApi } from '../../../api/DevicesApi/devicesApi';
import { theme } from '../../../shared/theme/Theme/theme';

vi.mock('../../../api/DevicesApi/devicesApi');

describe('DevicesPage', () => {
  const mockDevices = {
    data: [
      {
        _id: '1',
        networkId: 'network1',
        ip: '192.168.1.1',
        hostname: 'device1',
        tags: [],
      },
    ],
    total: 1,
    page: 1,
    limit: 20,
    totalPages: 1,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render empty state when no network selected', () => {
    render(
      <ThemeProvider theme={theme}>
        <DevicesPage networkId={null} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Please select a network to view devices')).toBeInTheDocument();
  });

  it('should load and display devices', async () => {
    vi.mocked(devicesApi.getAll).mockResolvedValue(mockDevices);

    render(
      <ThemeProvider theme={theme}>
        <DevicesPage networkId="network1" />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText('Devices (1)')).toBeInTheDocument();
    });
  });
});

