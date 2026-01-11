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

  devicesContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 1,
    p: 2,
    borderRadius: 2,
    border: '2px dashed',
    borderColor: 'divider',
    backgroundColor: 'grey.50',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      borderColor: 'primary.main',
      backgroundColor: 'rgba(37, 99, 235, 0.02)',
    },
  } as SxProps<Theme>,

  deviceChip: {
    cursor: 'pointer',
    fontWeight: 500,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'scale(1.1) translateY(-2px)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    },
  } as SxProps<Theme>,
};
