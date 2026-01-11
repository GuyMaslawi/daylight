import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  actionButton: {
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'scale(1.1) rotate(5deg)',
      backgroundColor: 'rgba(37, 99, 235, 0.1)',
    },
  } as SxProps<Theme>,

  deleteButton: {
    textTransform: 'none',
    borderRadius: 2,
    px: 2,
    py: 0.75,
    fontWeight: 500,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 15px -3px rgba(220, 38, 38, 0.3), 0 4px 6px -2px rgba(220, 38, 38, 0.2)',
    },
  } as SxProps<Theme>,

  addButton: {
    textTransform: 'none',
    borderRadius: 2,
    px: 3,
    py: 0.75,
    fontWeight: 600,
    background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3), 0 2px 4px -1px rgba(37, 99, 235, 0.2)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.4), 0 4px 6px -2px rgba(37, 99, 235, 0.3)',
      background: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
    },
    '&:active': {
      transform: 'translateY(0)',
    },
  } as SxProps<Theme>,
};
