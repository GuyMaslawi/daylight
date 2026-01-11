import React from 'react';
import { Box, AppBar, Toolbar, Typography, Container } from '@mui/material';
import { sx } from './PageLayout.sx';

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const PageLayout: React.FC<PageLayoutProps> = React.memo(({ children, title }) => {
  return (
    <Box sx={sx.root}>
      <AppBar position="static" sx={sx.appBar}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={sx.title}>
            Network Traffic Blocker
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="xl" sx={sx.container}>
        {title && (
          <Typography variant="h4" component="h1" sx={sx.pageTitle}>
            {title}
          </Typography>
        )}
        {children}
      </Container>
    </Box>
  );
});

PageLayout.displayName = 'PageLayout';
