import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { sx } from './ConfirmDialog.sx';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmColor?: 'primary' | 'secondary' | 'error';
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = React.memo(({
  open,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  confirmColor = 'primary',
}) => {
  return (
    <Dialog open={open} onClose={onCancel} sx={sx.dialog}>
      <DialogTitle sx={sx.title}>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={sx.content}>{message}</DialogContentText>
      </DialogContent>
      <DialogActions sx={sx.actions}>
        <Button onClick={onCancel} sx={sx.cancelButton}>
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          color={confirmColor}
          variant="contained"
          sx={sx.confirmButton}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
});

ConfirmDialog.displayName = 'ConfirmDialog';

