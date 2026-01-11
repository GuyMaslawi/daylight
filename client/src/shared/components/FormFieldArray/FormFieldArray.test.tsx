import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { ThemeProvider } from '@mui/material/styles';
import { FormFieldArray } from './FormFieldArray';
import { theme } from '../../theme/Theme/theme';

const TestForm = () => {
  const { control } = useForm({
    defaultValues: { items: [''] },
  });

  return (
    <FormFieldArray
      control={control}
      name="items"
      renderField={(index, field, onRemove) => (
        <input key={field.id} data-testid={`field-${index}`} />
      )}
      onAdd={vi.fn()}
    />
  );
};

describe('FormFieldArray', () => {
  it('should render', () => {
    render(
      <ThemeProvider theme={theme}>
        <TestForm />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('field-0')).toBeInTheDocument();
  });
});

