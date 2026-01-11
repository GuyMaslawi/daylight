import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { PageLayout } from './PageLayout';
import { theme } from '../../theme/Theme/theme';

describe('PageLayout', () => {
  it('should render children', () => {
    render(
      <ThemeProvider theme={theme}>
        <PageLayout>
          <div>Test Content</div>
        </PageLayout>
      </ThemeProvider>,
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should render title when provided', () => {
    render(
      <ThemeProvider theme={theme}>
        <PageLayout title="Test Page">
          <div>Content</div>
        </PageLayout>
      </ThemeProvider>,
    );

    expect(screen.getByText('Test Page')).toBeInTheDocument();
  });

  it('should render app bar with application title', () => {
    render(
      <ThemeProvider theme={theme}>
        <PageLayout>
          <div>Content</div>
        </PageLayout>
      </ThemeProvider>,
    );

    expect(screen.getByText('Network Traffic Blocker')).toBeInTheDocument();
  });
});

