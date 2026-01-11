import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { LoadingState } from './LoadingState';
import { theme } from '../../theme/Theme/theme';

describe('LoadingState', () => {
  it('should render loading spinner', () => {
    render(
      <ThemeProvider theme={theme}>
        <LoadingState />
      </ThemeProvider>,
    );

    const progress = screen.getByRole('progressbar');
    expect(progress).toBeInTheDocument();
  });

  it('should render default message', () => {
    render(
      <ThemeProvider theme={theme}>
        <LoadingState />
      </ThemeProvider>,
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should render custom message', () => {
    render(
      <ThemeProvider theme={theme}>
        <LoadingState message="Fetching data..." />
      </ThemeProvider>,
    );

    expect(screen.getByText('Fetching data...')).toBeInTheDocument();
  });

  it('should not render message when empty string', () => {
    render(
      <ThemeProvider theme={theme}>
        <LoadingState message="" />
      </ThemeProvider>,
    );

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });
});

