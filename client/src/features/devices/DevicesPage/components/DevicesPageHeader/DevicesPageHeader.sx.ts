import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    mb: 4,
    pb: 2,
    borderBottom: '2px solid',
    borderColor: 'divider',
    animation: 'slideInFromTop 0.4s ease-out',
    '@keyframes slideInFromTop': {
      from: {
        opacity: 0,
        transform: 'translateY(-20px)',
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)',
      },
    },
  } as SxProps<Theme>,

  title: {
    fontWeight: 700,
    fontSize: '1.75rem',
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    letterSpacing: '-0.02em',
  } as SxProps<Theme>,

  actions: {
    display: 'flex',
    gap: 1.5,
    alignItems: 'center',
  } as SxProps<Theme>,
};
