import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 300,
    gap: 3,
    py: 6,
    animation: 'fadeIn 0.5s ease-in-out',
    '@keyframes fadeIn': {
      from: {
        opacity: 0,
      },
      to: {
        opacity: 1,
      },
    },
  } as SxProps<Theme>,

  progress: {
    color: 'primary.main',
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    '@keyframes pulse': {
      '0%, 100%': {
        opacity: 1,
      },
      '50%': {
        opacity: 0.5,
      },
    },
  } as SxProps<Theme>,

  message: {
    color: 'text.secondary',
    fontSize: '0.9375rem',
    fontWeight: 500,
    animation: 'slideUp 0.5s ease-out',
    '@keyframes slideUp': {
      from: {
        opacity: 0,
        transform: 'translateY(10px)',
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)',
      },
    },
  } as SxProps<Theme>,
};
