import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { RulesPage } from './RulesPage';
import { rulesApi } from '../../../api/RulesApi/rulesApi';
import { theme } from '../../../shared/theme/Theme/theme';

vi.mock('../../../api/RulesApi/rulesApi');

describe('RulesPage', () => {
  const mockRules = [
    {
      _id: '1',
      networkId: 'network1',
      name: 'Test Rule',
      enabled: true,
      type: 'DOMAIN' as const,
      target: { domains: ['example.com'] },
      deviceScope: { mode: 'ALL_DEVICES' as const },
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render empty state when no network selected', () => {
    render(
      <ThemeProvider theme={theme}>
        <RulesPage networkId={null} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Please select a network to view rules')).toBeInTheDocument();
  });

  it('should load and display rules', async () => {
    vi.mocked(rulesApi.getAll).mockResolvedValue(mockRules as any);

    render(
      <ThemeProvider theme={theme}>
        <RulesPage networkId="network1" />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(screen.getByText('Rules (1)')).toBeInTheDocument();
    });
  });
});

