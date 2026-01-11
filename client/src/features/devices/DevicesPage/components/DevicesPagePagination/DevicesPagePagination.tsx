import React, { useCallback } from 'react';
import { Stack, Pagination } from '@mui/material';
import { sx } from './DevicesPagePagination.sx';

interface DevicesPagePaginationProps {
  totalPages: number;
  page: number;
  onPageChange: (_: React.ChangeEvent<unknown>, page: number) => void;
}

export const DevicesPagePagination = React.memo<DevicesPagePaginationProps>(({
  totalPages,
  page,
  onPageChange,
}) => {

  if (totalPages <= 1) {
    return null;
  }

  return (
    <Stack direction="row" justifyContent="center" sx={sx.pagination}>
      <Pagination
        count={totalPages}
        page={page}
        onChange={onPageChange}
        color="primary"
      />
    </Stack>
  );
});

DevicesPagePagination.displayName = 'DevicesPagePagination';

