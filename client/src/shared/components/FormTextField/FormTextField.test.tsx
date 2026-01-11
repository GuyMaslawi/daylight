import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { ThemeProvider } from '@mui/material/styles';
import { FormTextField } from './FormTextField';
import { theme } from '../../theme/Theme/theme';

const TestForm = ({ onSubmit }: { onSubmit: (data: any) => void }) => {
  const { control, handleSubmit } = useForm({
    defaultValues: { testField: '' },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormTextField name="testField" control={control} label="Test Field" />
      <button type="submit">Submit</button>
    </form>
  );
};

describe('FormTextField', () => {
  it('should render', () => {
    const onSubmit = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <TestForm onSubmit={onSubmit} />
      </ThemeProvider>,
    );

    expect(screen.getByLabelText('Test Field')).toBeInTheDocument();
  });
});

