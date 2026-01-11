import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  container: {
    width: '100%',
    animation: 'fadeIn 0.3s ease-in-out',
    '@keyframes fadeIn': {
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
    background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    letterSpacing: '-0.02em',
  } as SxProps<Theme>,

  addButton: {
    textTransform: 'none',
    fontWeight: 600,
    borderRadius: 2,
    px: 3,
    py: 0.75,
    background: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 6px -1px rgba(124, 58, 237, 0.3), 0 2px 4px -1px rgba(124, 58, 237, 0.2)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 15px -3px rgba(124, 58, 237, 0.4), 0 4px 6px -2px rgba(124, 58, 237, 0.3)',
      background: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
    },
    '&:active': {
      transform: 'translateY(0)',
    },
  } as SxProps<Theme>,

  alert: {
    mb: 2,
    borderRadius: 2,
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    animation: 'slideDown 0.3s ease-out',
    '@keyframes slideDown': {
      from: {
        opacity: 0,
        transform: 'translateY(-10px)',
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)',
      },
    },
  } as SxProps<Theme>,

  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400,
    flexDirection: 'column',
    gap: 2,
    animation: 'fadeIn 0.5s ease-in-out',
  } as SxProps<Theme>,
};
