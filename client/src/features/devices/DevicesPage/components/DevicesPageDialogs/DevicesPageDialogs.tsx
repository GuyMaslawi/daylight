import React, { useCallback } from 'react';
import { Device } from '../../../../../api/DevicesApi/devicesApi';
import { DeviceDialog } from '../../../DeviceDialog/DeviceDialog';
import { ConfirmDialog } from '../../../../../shared/components/ConfirmDialog/ConfirmDialog';

interface DevicesPageDialogsProps {
  networkId: string;
  deleteDialog: string | null;
  deviceDialog: Device | null;
  createDialog: boolean;
  onDelete: (deviceId: string) => void;
  onCloseDeleteDialog: () => void;
  onCloseCreateDialog: () => void;
  onCloseEditDialog: () => void;
}

export const DevicesPageDialogs = React.memo<DevicesPageDialogsProps>(({
  networkId,
  deleteDialog,
  deviceDialog,
  createDialog,
  onDelete,
  onCloseDeleteDialog,
  onCloseCreateDialog,
  onCloseEditDialog,
}) => {
  const handleConfirmDelete = useCallback(() => {
    if (deleteDialog) {
      onDelete(deleteDialog);
    }
  }, [deleteDialog, onDelete]);

  return (
    <>
      <ConfirmDialog
        open={deleteDialog !== null}
        title="Delete Device"
        message="Are you sure you want to delete this device? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="error"
        onConfirm={handleConfirmDelete}
        onCancel={onCloseDeleteDialog}
      />

      <DeviceDialog
        open={createDialog}
        networkId={networkId}
        onClose={onCloseCreateDialog}
      />

      <DeviceDialog
        open={deviceDialog !== null}
        networkId={networkId}
        device={deviceDialog || undefined}
        onClose={onCloseEditDialog}
      />
    </>
  );
});

DevicesPageDialogs.displayName = 'DevicesPageDialogs';

