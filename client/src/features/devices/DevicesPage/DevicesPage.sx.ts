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
