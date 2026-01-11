import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { RulesTable } from './RulesTable';
import { theme } from '../../../shared/theme/Theme/theme';
import { Rule, RuleType, DeviceScopeMode } from '../../../api/RulesApi/rulesApi';

describe('RulesTable', () => {
  const mockRules: Rule[] = [
    {
      _id: '1',
      networkId: 'network1',
      name: 'Block Social Media',
      enabled: true,
      type: RuleType.DOMAIN,
      target: {
        domains: ['facebook.com', 'twitter.com'],
      },
      deviceScope: {
        mode: DeviceScopeMode.ALL_DEVICES,
      },
      createdAt: '2024-01-01T00:00:00Z',
    },
  ];

  it('should render rules', () => {
    render(
      <ThemeProvider theme={theme}>
        <RulesTable
          rules={mockRules}
          onToggle={vi.fn()}
          onDelete={vi.fn()}
          onEdit={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Block Social Media')).toBeInTheDocument();
    expect(screen.getByText('DOMAIN')).toBeInTheDocument();
  });

  it('should call onToggle when switch is clicked', () => {
    const onToggle = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <RulesTable
          rules={mockRules}
          onToggle={onToggle}
          onDelete={vi.fn()}
          onEdit={vi.fn()}
        />
      </ThemeProvider>,
    );

    const switchElement = screen.getByRole('checkbox');
    fireEvent.click(switchElement);

    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('should show empty state when no rules', () => {
    render(
      <ThemeProvider theme={theme}>
        <RulesTable
          rules={[]}
          onToggle={vi.fn()}
          onDelete={vi.fn()}
          onEdit={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('No rules found')).toBeInTheDocument();
  });
});

