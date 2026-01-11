import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { sx } from './LoadingState.sx';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = React.memo(({ message = 'Loading...' }) => {
  return (
    <Box sx={sx.container}>
      <CircularProgress sx={sx.progress} />
      {message && (
        <Typography variant="body1" sx={sx.message}>
          {message}
        </Typography>
      )}
    </Box>
  );
});

LoadingState.displayName = 'LoadingState';

