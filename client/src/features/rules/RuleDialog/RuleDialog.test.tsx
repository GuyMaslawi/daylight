import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { RuleDialog } from './RuleDialog';
import { rulesApi, RuleType, DeviceScopeMode } from '../../../api/RulesApi/rulesApi';
import { devicesApi } from '../../../api/DevicesApi/devicesApi';
import { theme } from '../../../shared/theme/Theme/theme';

vi.mock('../../../api/RulesApi/rulesApi');
vi.mock('../../../api/DevicesApi/devicesApi');

describe('RuleDialog', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(devicesApi.getAll).mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
      limit: 20,
      totalPages: 1,
    });
  });

  it('should render create dialog', () => {
    render(
      <ThemeProvider theme={theme}>
        <RuleDialog
          open={true}
          networkId="network1"
          onClose={vi.fn()}
          onSave={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Create Rule')).toBeInTheDocument();
  });

  it('should render edit dialog with rule data', () => {
    const rule = {
      _id: '1',
      networkId: 'network1',
      name: 'Test Rule',
      enabled: true,
      type: RuleType.DOMAIN,
      target: { domains: ['example.com'] },
      deviceScope: { mode: DeviceScopeMode.ALL_DEVICES },
    };

    render(
      <ThemeProvider theme={theme}>
        <RuleDialog
          open={true}
          networkId="network1"
          rule={rule as any}
          onClose={vi.fn()}
          onSave={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Edit Rule')).toBeInTheDocument();
  });
});

