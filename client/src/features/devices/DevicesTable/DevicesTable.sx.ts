import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  container: {
    borderRadius: 2,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px) saturate(180%)',
    WebkitBackdropFilter: 'blur(10px) saturate(180%)',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    border: '1px solid',
    borderColor: 'rgba(255, 255, 255, 0.8)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
  } as SxProps<Theme>,

  table: {
    minWidth: 650,
    '& .MuiTableCell-root': {
      borderBottom: '1px solid',
      borderColor: 'divider',
    },
  } as SxProps<Theme>,

  headerCell: {
    fontWeight: 600,
    fontSize: '0.875rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'text.secondary',
    backgroundColor: 'grey.50',
    py: 1.5,
    px: 2,
  } as SxProps<Theme>,

  checkboxCell: {
    backgroundColor: 'grey.50',
  } as SxProps<Theme>,

  cell: {
    py: 1.5,
    px: 2,
    fontSize: '0.875rem',
    color: 'text.primary',
  } as SxProps<Theme>,

  row: {
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: 'rgba(37, 99, 235, 0.04)',
      transform: 'translateX(2px)',
    },
    '&.Mui-selected': {
      backgroundColor: 'rgba(37, 99, 235, 0.08)',
      '&:hover': {
        backgroundColor: 'rgba(37, 99, 235, 0.12)',
      },
    },
  } as SxProps<Theme>,

  emptyCell: {
    py: 6,
    color: 'text.secondary',
    fontSize: '0.875rem',
  } as SxProps<Theme>,

  tagsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 0.5,
  } as SxProps<Theme>,

  tag: {
    fontSize: '0.75rem',
    height: 24,
    borderRadius: 1,
    fontWeight: 500,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'scale(1.05)',
    },
  } as SxProps<Theme>,

  actionButton: {
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'scale(1.15)',
      backgroundColor: 'rgba(37, 99, 235, 0.08)',
    },
  } as SxProps<Theme>,
};
