import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DevicesPageHeader } from './DevicesPageHeader';
import { theme } from '../../../../../shared/theme/Theme/theme';

describe('DevicesPageHeader', () => {
  it('should render', () => {
    render(
      <ThemeProvider theme={theme}>
        <DevicesPageHeader total={10} actions={<div>Actions</div>} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Devices (10)')).toBeInTheDocument();
  });
});

