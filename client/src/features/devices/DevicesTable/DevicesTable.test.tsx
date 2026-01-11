import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DevicesTable } from './DevicesTable';
import { theme } from '../../../shared/theme/Theme/theme';
import type { Device } from '../../../api/DevicesApi/devicesApi';

describe('DevicesTable', () => {
  const mockDevices: Device[] = [
    {
      _id: '1',
      networkId: 'network1',
      ip: '192.168.1.1',
      hostname: 'device1',
      mac: '00:11:22:33:44:55',
      vendor: 'Apple',
      os: 'macOS',
      tags: ['server', 'production'],
      lastSeenAt: '2024-01-01T00:00:00Z',
    },
    {
      _id: '2',
      networkId: 'network1',
      ip: '192.168.1.2',
      hostname: 'device2',
      vendor: 'Dell',
      os: 'Windows',
      tags: [],
    },
  ];

  it('should render devices', () => {
    render(
      <ThemeProvider theme={theme}>
        <DevicesTable
          devices={mockDevices}
          selected={[]}
          onSelect={vi.fn()}
          onSelectAll={vi.fn()}
          onDelete={vi.fn()}
          onEdit={vi.fn()}
          onSort={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('192.168.1.1')).toBeInTheDocument();
    expect(screen.getByText('device1')).toBeInTheDocument();
    expect(screen.getByText('Apple')).toBeInTheDocument();
  });

  it('should call onSelect when checkbox is clicked', () => {
    const onSelect = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <DevicesTable
          devices={mockDevices}
          selected={[]}
          onSelect={onSelect}
          onSelectAll={vi.fn()}
          onDelete={vi.fn()}
          onEdit={vi.fn()}
          onSort={vi.fn()}
        />
      </ThemeProvider>,
    );

    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);

    expect(onSelect).toHaveBeenCalledWith('1');
  });

  it('should show empty state when no devices', () => {
    render(
      <ThemeProvider theme={theme}>
        <DevicesTable
          devices={[]}
          selected={[]}
          onSelect={vi.fn()}
          onSelectAll={vi.fn()}
          onDelete={vi.fn()}
          onEdit={vi.fn()}
          onSort={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('No devices found')).toBeInTheDocument();
  });
});

