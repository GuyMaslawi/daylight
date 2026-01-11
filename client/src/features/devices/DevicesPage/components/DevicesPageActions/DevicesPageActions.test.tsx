import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DevicesPageActions } from './DevicesPageActions';
import { theme } from '../../../../../shared/theme/Theme/theme';

describe('DevicesPageActions', () => {
  it('should render', () => {
    render(
      <ThemeProvider theme={theme}>
        <DevicesPageActions
          selectedCount={0}
          onBulkDelete={vi.fn()}
          onCreate={vi.fn()}
          selectedDeviceIds={[]}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Add Device')).toBeInTheDocument();
  });
});

