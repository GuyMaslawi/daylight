import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1.5,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  } as SxProps<Theme>,

  fieldRow: {
    display: 'flex',
    gap: 1.5,
    alignItems: 'flex-start',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateX(2px)',
    },
  } as SxProps<Theme>,

  deleteButton: {
    flexShrink: 0,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'scale(1.15) rotate(90deg)',
      backgroundColor: 'rgba(220, 38, 38, 0.1)',
    },
  } as SxProps<Theme>,

  addButton: {
    textTransform: 'none',
    fontWeight: 500,
    borderRadius: 2,
    alignSelf: 'flex-start',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    },
  } as SxProps<Theme>,
};
