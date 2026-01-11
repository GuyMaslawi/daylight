import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { NetworkSelector } from './NetworkSelector';
import { networksApi } from '../../../api/NetworksApi/networksApi';
import { theme } from '../../../shared/theme/Theme/theme';

vi.mock('../../../api/NetworksApi/networksApi');

describe('NetworkSelector', () => {
  const mockNetworks = [
    { _id: '1', name: 'Network 1', cidr: '192.168.1.0/24' },
    { _id: '2', name: 'Network 2' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should load and display networks', async () => {
    vi.mocked(networksApi.getAll).mockResolvedValue(mockNetworks);

    const onChange = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <NetworkSelector value={null} onChange={onChange} />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText('Network 1 (192.168.1.0/24)')).toBeInTheDocument();
    });

    expect(screen.getByText('Network 2')).toBeInTheDocument();
  });

  it('should call onChange with first network when value is null', async () => {
    vi.mocked(networksApi.getAll).mockResolvedValue(mockNetworks);

    const onChange = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <NetworkSelector value={null} onChange={onChange} />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith('1');
    });
  });

  it('should display selected network', async () => {
    vi.mocked(networksApi.getAll).mockResolvedValue(mockNetworks);

    const onChange = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <NetworkSelector value="2" onChange={onChange} />
      </ThemeProvider>,
    );

    await waitFor(() => {
      const select = screen.getByRole('combobox');
      expect(select).toHaveValue('2');
    });
  });
});

