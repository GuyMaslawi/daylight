import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  formControl: {
    minWidth: 200,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-1px)',
    },
    '& .MuiOutlinedInput-root': {
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: 'primary.main',
          borderWidth: 2,
        },
      },
      '&.Mui-focused': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderWidth: 2,
          borderColor: 'primary.main',
        },
      },
    },
  } as SxProps<Theme>,

  select: {
    fontWeight: 500,
  } as SxProps<Theme>,

  menuItem: {
    transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      backgroundColor: 'rgba(37, 99, 235, 0.08)',
      transform: 'translateX(4px)',
    },
    '&.Mui-selected': {
      backgroundColor: 'rgba(37, 99, 235, 0.12)',
      '&:hover': {
        backgroundColor: 'rgba(37, 99, 235, 0.16)',
      },
    },
  } as SxProps<Theme>,

  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    py: 2,
  } as SxProps<Theme>,

  error: {
    color: 'error.main',
    fontSize: '0.875rem',
    py: 1,
    px: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(220, 38, 38, 0.1)',
  } as SxProps<Theme>,
};
