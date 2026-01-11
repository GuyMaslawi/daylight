import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  field: {
    mb: 2,
  } as SxProps<Theme>,

  label: {
    mb: 1.5,
    fontWeight: 600,
    fontSize: '0.875rem',
    color: 'text.primary',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  } as SxProps<Theme>,

  inputRow: {
    display: 'flex',
    gap: 1.5,
    alignItems: 'flex-start',
    mb: 1.5,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateX(2px)',
    },
  } as SxProps<Theme>,

  addButton: {
    textTransform: 'none',
    fontWeight: 500,
    borderRadius: 2,
    mt: 1,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    },
  } as SxProps<Theme>,
};
