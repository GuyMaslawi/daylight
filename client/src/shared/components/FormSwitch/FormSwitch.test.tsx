import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { ThemeProvider } from '@mui/material/styles';
import { FormSwitch } from './FormSwitch';
import { theme } from '../../theme/Theme/theme';

const TestForm = ({ onSubmit }: { onSubmit: (data: any) => void }) => {
  const { control, handleSubmit } = useForm({
    defaultValues: { testField: false },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormSwitch name="testField" control={control} label="Test Field" />
      <button type="submit">Submit</button>
    </form>
  );
};

describe('FormSwitch', () => {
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

