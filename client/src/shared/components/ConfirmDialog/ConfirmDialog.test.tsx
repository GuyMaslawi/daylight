import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { ConfirmDialog } from './ConfirmDialog';
import { theme } from '../../theme/Theme/theme';

describe('ConfirmDialog', () => {
  it('should render when open', () => {
    render(
      <ThemeProvider theme={theme}>
        <ConfirmDialog
          open={true}
          title="Test Title"
          message="Test Message"
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Message')).toBeInTheDocument();
  });

  it('should not render when closed', () => {
    render(
      <ThemeProvider theme={theme}>
        <ConfirmDialog
          open={false}
          title="Test Title"
          message="Test Message"
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.queryByText('Test Title')).not.toBeInTheDocument();
  });

  it('should call onConfirm when confirm button is clicked', () => {
    const onConfirm = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <ConfirmDialog
          open={true}
          title="Test Title"
          message="Test Message"
          onConfirm={onConfirm}
          onCancel={vi.fn()}
        />
      </ThemeProvider>,
    );

    const confirmButton = screen.getByText('Confirm');
    fireEvent.click(confirmButton);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('should call onCancel when cancel button is clicked', () => {
    const onCancel = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <ConfirmDialog
          open={true}
          title="Test Title"
          message="Test Message"
          onConfirm={vi.fn()}
          onCancel={onCancel}
        />
      </ThemeProvider>,
    );

    const cancelButton = screen.getByText('Cancel');
    fireEvent.click(cancelButton);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('should use custom button texts', () => {
    render(
      <ThemeProvider theme={theme}>
        <ConfirmDialog
          open={true}
          title="Test Title"
          message="Test Message"
          confirmText="Delete"
          cancelText="Keep"
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Delete')).toBeInTheDocument();
    expect(screen.getByText('Keep')).toBeInTheDocument();
  });
});

