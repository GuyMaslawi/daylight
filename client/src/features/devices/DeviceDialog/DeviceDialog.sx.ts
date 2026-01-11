import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  dialog: {
    '& .MuiDialog-paper': {
      borderRadius: 3,
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      border: '1px solid',
      borderColor: 'rgba(255, 255, 255, 0.9)',
      animation: 'dialogSlideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      '@keyframes dialogSlideIn': {
        from: {
          opacity: 0,
          transform: 'scale(0.95) translateY(-20px)',
        },
        to: {
          opacity: 1,
          transform: 'scale(1) translateY(0)',
        },
      },
    },
    '& .MuiBackdrop-root': {
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
    },
  } as SxProps<Theme>,

  title: {
    fontWeight: 700,
    fontSize: '1.375rem',
    pb: 2,
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    borderBottom: '2px solid',
    borderColor: 'divider',
  } as SxProps<Theme>,

  content: {
    pt: 3,
    pb: 2,
  } as SxProps<Theme>,

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2.5,
  } as SxProps<Theme>,

  field: {
    mb: 0,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-1px)',
    },
  } as SxProps<Theme>,

  actions: {
    px: 3,
    pb: 3,
    pt: 2.5,
    gap: 1.5,
    borderTop: '2px solid',
    borderColor: 'divider',
    backgroundColor: 'grey.50',
  } as SxProps<Theme>,

  button: {
    textTransform: 'none',
    fontWeight: 600,
    borderRadius: 2,
    px: 3,
    py: 1,
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
  } as SxProps<Theme>,
};
