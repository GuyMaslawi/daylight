import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  field: {
    mb: 1.5,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-1px)',
    },
  } as SxProps<Theme>,
};
