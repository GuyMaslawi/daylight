import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1.5,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  } as SxProps<Theme>,

  inputRow: {
    display: 'flex',
    gap: 1.5,
    alignItems: 'flex-start',
  } as SxProps<Theme>,

  addButton: {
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

  tagsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 1,
    p: 1.5,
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

  tag: {
    textTransform: 'none',
    fontWeight: 500,
    fontSize: '0.8125rem',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'scale(1.05) translateY(-1px)',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
  } as SxProps<Theme>,
};
