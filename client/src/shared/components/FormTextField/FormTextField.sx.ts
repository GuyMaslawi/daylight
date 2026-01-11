import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  field: {
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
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
    '&:hover': {
      transform: 'translateY(-1px)',
    },
  } as SxProps<Theme>,
};
