import { SxProps, Theme } from '@mui/material/styles';

export const sx = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'background.default',
    backgroundImage: `
      radial-gradient(at 0% 0%, rgba(37, 99, 235, 0.08) 0px, transparent 50%),
      radial-gradient(at 100% 0%, rgba(124, 58, 237, 0.08) 0px, transparent 50%),
      radial-gradient(at 100% 100%, rgba(37, 99, 235, 0.05) 0px, transparent 50%),
      radial-gradient(at 0% 100%, rgba(124, 58, 237, 0.05) 0px, transparent 50%),
      linear-gradient(135deg, rgba(248, 250, 252, 0.9) 0%, rgba(241, 245, 249, 0.9) 100%)
    `,
    backgroundAttachment: 'fixed',
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(15, 23, 42, 0.02) 2px,
          rgba(15, 23, 42, 0.02) 4px
        ),
        repeating-linear-gradient(
          90deg,
          transparent,
          transparent 2px,
          rgba(15, 23, 42, 0.02) 2px,
          rgba(15, 23, 42, 0.02) 4px
        )
      `,
      pointerEvents: 'none',
      zIndex: 0,
    },
  } as SxProps<Theme>,

  appBar: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(12px) saturate(180%)',
    WebkitBackdropFilter: 'blur(12px) saturate(180%)',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    borderBottom: '1px solid',
    borderColor: 'divider',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    zIndex: 1100,
  } as SxProps<Theme>,

  title: {
    flexGrow: 1,
    fontWeight: 700,
    fontSize: '1.25rem',
    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    letterSpacing: '-0.01em',
  } as SxProps<Theme>,

  container: {
    flex: 1,
    py: 4,
    px: 2,
    maxWidth: 1400,
    margin: '0 auto',
    width: '100%',
    animation: 'fadeIn 0.4s ease-in-out',
    position: 'relative',
    zIndex: 1,
    '@keyframes fadeIn': {
      from: {
        opacity: 0,
      },
      to: {
        opacity: 1,
      },
    },
  } as SxProps<Theme>,

  pageTitle: {
    mb: 4,
    fontWeight: 700,
    fontSize: '2rem',
    letterSpacing: '-0.02em',
  } as SxProps<Theme>,
};
