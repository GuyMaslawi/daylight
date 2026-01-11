import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DevicesPagePagination } from './DevicesPagePagination';
import { theme } from '../../../../../shared/theme/Theme/theme';

describe('DevicesPagePagination', () => {
  it('should render when totalPages > 1', () => {
    render(
      <ThemeProvider theme={theme}>
        <DevicesPagePagination
          totalPages={5}
          page={1}
          onPageChange={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('should not render when totalPages <= 1', () => {
    const { container } = render(
      <ThemeProvider theme={theme}>
        <DevicesPagePagination
          totalPages={1}
          page={1}
          onPageChange={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(container.firstChild).toBeNull();
  });
});

