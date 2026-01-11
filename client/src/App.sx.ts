import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  container: {
    width: '100%',
    maxWidth: 1400,
    margin: '0 auto',
    px: 3,
    py: 4,
  } as SxProps<Theme>,

  networkSelector: {
    mb: 4,
    animation: 'slideInFromTop 0.4s ease-out',
    '@keyframes slideInFromTop': {
      from: {
        opacity: 0,
        transform: 'translateY(-20px)',
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)',
      },
    },
  } as SxProps<Theme>,

  tabsContainer: {
    mb: 4,
    borderBottom: '2px solid',
    borderColor: 'divider',
    animation: 'fadeIn 0.5s ease-in-out',
    '@keyframes fadeIn': {
      from: {
        opacity: 0,
      },
      to: {
        opacity: 1,
      },
    },
    '& .MuiTabs-root': {
      '& .MuiTabs-indicator': {
        height: 3,
        borderRadius: '3px 3px 0 0',
        background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
      },
    },
    '& .MuiTab-root': {
      textTransform: 'none',
      fontWeight: 600,
      fontSize: '1rem',
      minHeight: 56,
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        color: 'primary.main',
        backgroundColor: 'rgba(37, 99, 235, 0.04)',
      },
      '&.Mui-selected': {
        fontWeight: 700,
        color: 'primary.main',
      },
    },
  } as SxProps<Theme>,

  tab: {
    textTransform: 'none',
    fontWeight: 600,
  } as SxProps<Theme>,

  content: {
    animation: 'fadeInUp 0.4s ease-out',
    '@keyframes fadeInUp': {
      from: {
        opacity: 0,
        transform: 'translateY(20px)',
      },
      to: {
        opacity: 1,
        transform: 'translateY(0)',
      },
    },
  } as SxProps<Theme>,
};
