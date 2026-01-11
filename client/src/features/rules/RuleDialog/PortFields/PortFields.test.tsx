import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { ThemeProvider } from '@mui/material/styles';
import { PortFields } from './PortFields';
import { RuleFormData } from '../RuleDialog.schema';
import { theme } from '../../../../shared/theme/Theme/theme';

const TestForm = () => {
  const { control } = useForm<RuleFormData>({
    defaultValues: { ports: [''] },
  });

  return (
    <PortFields
      control={control}
      fields={[{ id: '1' }]}
      onAppend={vi.fn()}
      onRemove={vi.fn()}
    />
  );
};

describe('PortFields', () => {
  it('should render', () => {
    render(
      <ThemeProvider theme={theme}>
        <TestForm />
      </ThemeProvider>,
    );

    expect(screen.getByText('Ports')).toBeInTheDocument();
  });
});

