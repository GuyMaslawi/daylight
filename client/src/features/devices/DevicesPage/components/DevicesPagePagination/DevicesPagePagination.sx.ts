import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  pagination: {
    mt: 4,
    mb: 2,
    py: 2,
    animation: 'fadeIn 0.5s ease-in-out',
    '@keyframes fadeIn': {
      from: {
        opacity: 0,
      },
      to: {
        opacity: 1,
      },
    },
    '& .MuiPaginationItem-root': {
      fontWeight: 500,
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        transform: 'scale(1.1)',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
      },
      '&.Mui-selected': {
        fontWeight: 700,
        boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3), 0 2px 4px -1px rgba(37, 99, 235, 0.2)',
        '&:hover': {
          boxShadow: '0 6px 8px -1px rgba(37, 99, 235, 0.4), 0 4px 6px -1px rgba(37, 99, 235, 0.3)',
        },
      },
    },
  } as SxProps<Theme>,
};
