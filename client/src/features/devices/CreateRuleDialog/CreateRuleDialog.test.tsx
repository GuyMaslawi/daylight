import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { CreateRuleDialog } from './CreateRuleDialog';
import { theme } from '../../../shared/theme/Theme/theme';

describe('CreateRuleDialog', () => {
  it('should not render when networkId is null', () => {
    const { container } = render(
      <ThemeProvider theme={theme}>
        <CreateRuleDialog
          open={true}
          networkId={null}
          deviceIds={[]}
          onClose={vi.fn()}
          onSave={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(container.firstChild).toBeNull();
  });

  it('should render RuleDialog when networkId is provided', () => {
    render(
      <ThemeProvider theme={theme}>
        <CreateRuleDialog
          open={true}
          networkId="network1"
          deviceIds={['device1', 'device2']}
          onClose={vi.fn()}
          onSave={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Create Rule')).toBeInTheDocument();
  });
});

