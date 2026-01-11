import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { DevicesPageDialogs } from './DevicesPageDialogs';
import { Device } from '../../../../../api/DevicesApi/devicesApi';
import { theme } from '../../../../../shared/theme/Theme/theme';

const mockDevice: Device = {
  _id: '1',
  networkId: 'n1',
  ip: '192.168.1.1',
  tags: [],
};

describe('DevicesPageDialogs', () => {
  it('should render', () => {
    render(
      <ThemeProvider theme={theme}>
        <DevicesPageDialogs
          networkId="n1"
          deleteDialog={null}
          deviceDialog={null}
          createDialog={false}
          onDelete={vi.fn()}
          onCloseDeleteDialog={vi.fn()}
          onCloseCreateDialog={vi.fn()}
          onCloseEditDialog={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.queryByText('Delete Device')).not.toBeInTheDocument();
  });
});

