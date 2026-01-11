import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DeviceFilters } from './DeviceFilters';
import { theme } from '../../../shared/theme/Theme/theme';
import type { QueryDevicesDto } from '../../../api/DevicesApi/devicesApi';

describe('DeviceFilters', () => {
  const mockFilters: QueryDevicesDto = {
    search: '',
    vendor: '',
    os: '',
  };

  it('should render all filter fields', () => {
    render(
      <ThemeProvider theme={theme}>
        <DeviceFilters
          filters={mockFilters}
          onChange={vi.fn()}
          onReset={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByLabelText('Search')).toBeInTheDocument();
    expect(screen.getByLabelText('Vendor')).toBeInTheDocument();
    expect(screen.getByLabelText('OS')).toBeInTheDocument();
    expect(screen.getByText('Reset')).toBeInTheDocument();
  });

  it('should call onChange when search field changes', () => {
    const onChange = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <DeviceFilters
          filters={mockFilters}
          onChange={onChange}
          onReset={vi.fn()}
        />
      </ThemeProvider>,
    );

    const searchField = screen.getByLabelText('Search');
    fireEvent.change(searchField, { target: { value: 'test' } });

    expect(onChange).toHaveBeenCalledWith({ ...mockFilters, search: 'test' });
  });

  it('should call onReset when reset button is clicked', () => {
    const onReset = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <DeviceFilters
          filters={mockFilters}
          onChange={vi.fn()}
          onReset={onReset}
        />
      </ThemeProvider>,
    );

    const resetButton = screen.getByText('Reset');
    fireEvent.click(resetButton);

    expect(onReset).toHaveBeenCalled();
  });
});

