import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { ThemeProvider } from '@mui/material/styles';
import { FormTags } from './FormTags';
import { theme } from '../../theme/Theme/theme';

const TestForm = () => {
  const { control } = useForm({
    defaultValues: { tags: [] },
  });

  return <FormTags name="tags" control={control} />;
};

describe('FormTags', () => {
  it('should render', () => {
    render(
      <ThemeProvider theme={theme}>
        <TestForm />
      </ThemeProvider>,
    );

    expect(screen.getByLabelText('Tags')).toBeInTheDocument();
  });
});

