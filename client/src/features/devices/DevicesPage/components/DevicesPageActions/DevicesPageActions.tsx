import React from 'react';
import { Button, IconButton, Tooltip } from '@mui/material';
import { Block as BlockIcon, Add as AddIcon } from '@mui/icons-material';
import { sx } from './DevicesPageActions.sx';

interface DevicesPageActionsProps {
  selectedCount: number;
  onCreateRule?: (deviceIds: string[]) => void;
  onBulkDelete: () => void;
  onCreate: () => void;
  selectedDeviceIds: string[];
}

export const DevicesPageActions = React.memo<DevicesPageActionsProps>(({
  selectedCount,
  onCreateRule,
  onBulkDelete,
  onCreate,
  selectedDeviceIds,
}) => {
  const handleCreateRule = React.useCallback(() => {
    onCreateRule?.(selectedDeviceIds);
  }, [onCreateRule, selectedDeviceIds]);

  return (
    <>
      {selectedCount > 0 && (
        <>
          {onCreateRule && (
            <Tooltip title="Create rule for selected devices">
              <IconButton
                onClick={handleCreateRule}
                color="primary"
                sx={sx.actionButton}
              >
                <BlockIcon />
              </IconButton>
            </Tooltip>
          )}
          <Button
            variant="outlined"
            color="error"
            onClick={onBulkDelete}
            size="small"
            sx={sx.deleteButton}
          >
            Delete Selected ({selectedCount})
          </Button>
        </>
      )}
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onCreate}
        size="small"
        sx={sx.addButton}
      >
        Add Device
      </Button>
    </>
  );
});

DevicesPageActions.displayName = 'DevicesPageActions';

