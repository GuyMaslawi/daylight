import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  container: {
    display: 'flex',
    gap: 2,
    mb: 4,
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    p: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px) saturate(180%)',
    WebkitBackdropFilter: 'blur(10px) saturate(180%)',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    border: '1px solid',
    borderColor: 'rgba(255, 255, 255, 0.8)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    animation: 'slideInFromLeft 0.4s ease-out',
    '@keyframes slideInFromLeft': {
      from: {
        opacity: 0,
        transform: 'translateX(-20px)',
      },
      to: {
        opacity: 1,
        transform: 'translateX(0)',
      },
    },
    '&:hover': {
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    },
  } as SxProps<Theme>,

  searchField: {
    flex: '1 1 300px',
    '& .MuiOutlinedInput-root': {
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        transform: 'translateY(-1px)',
      },
    },
  } as SxProps<Theme>,

  filterField: {
    minWidth: 150,
    '& .MuiOutlinedInput-root': {
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        transform: 'translateY(-1px)',
      },
    },
  } as SxProps<Theme>,

  resetButton: {
    textTransform: 'none',
    fontWeight: 500,
    borderRadius: 2,
    px: 2.5,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    },
  } as SxProps<Theme>,
};
