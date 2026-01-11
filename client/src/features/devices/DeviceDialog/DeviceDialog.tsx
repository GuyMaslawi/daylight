import React, { useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Chip,
  TextField,
} from '@mui/material';
import { Device } from '../../../api/DevicesApi/devicesApi';
import { useCreateDevice, useUpdateDevice } from '../../../api/DevicesApi/useDevices';
import { FormTextField } from '../../../shared/components/FormTextField/FormTextField';
import { FormTags } from '../../../shared/components/FormTags/FormTags';
import { deviceFormSchema, DeviceFormData } from './DeviceDialog.schema';
import { mapDeviceToFormData, mapFormDataToCreateDto } from './DeviceDialog.utils';
import { sx } from './DeviceDialog.sx';

interface DeviceDialogProps {
  open: boolean;
  networkId: string;
  device?: Device;
  onClose: () => void;
}

export const DeviceDialog: React.FC<DeviceDialogProps> = React.memo(({
  open,
  networkId,
  device,
  onClose,
}) => {
  const createDeviceMutation = useCreateDevice();
  const updateDeviceMutation = useUpdateDevice();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isValid },
  } = useForm<DeviceFormData>({
    resolver: zodResolver(deviceFormSchema),
    defaultValues: {
      ip: '',
      hostname: '',
      mac: '',
      vendor: '',
      os: '',
      tags: [],
    },
    mode: 'onChange',
  });

  useEffect(() => {
    if (open) {
      reset(device ? mapDeviceToFormData(device) : {
        ip: '',
        hostname: '',
        mac: '',
        vendor: '',
        os: '',
        tags: [],
      });
    }
  }, [open, device, reset]);

  const onSubmit = useCallback(async (data: DeviceFormData) => {
    try {
      const deviceData = mapFormDataToCreateDto(networkId, data);

      if (device) {
        await updateDeviceMutation.mutateAsync({
          networkId,
          id: device._id,
          data: deviceData,
        });
      } else {
        await createDeviceMutation.mutateAsync({
          networkId,
          data: deviceData,
        });
      }
      onClose();
    } catch (err) {
      console.error('Failed to save device:', err);
    }
  }, [networkId, device, createDeviceMutation, updateDeviceMutation, onClose]);

  const isLoading = createDeviceMutation.isPending || updateDeviceMutation.isPending;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth sx={sx.dialog}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle sx={sx.title}>{device ? 'Edit Device' : 'Create Device'}</DialogTitle>
        <DialogContent sx={sx.content}>
          <Box sx={sx.form}>
            <FormTextField
              name="ip"
              control={control}
              label="IP Address"
              required
              fullWidth
              placeholder="192.168.1.1"
            />

            <FormTextField
              name="hostname"
              control={control}
              label="Hostname"
              fullWidth
              placeholder="device-hostname"
            />

            <FormTextField
              name="mac"
              control={control}
              label="MAC Address"
              fullWidth
              placeholder="00:11:22:33:44:55"
            />

            <FormTextField
              name="vendor"
              control={control}
              label="Vendor"
              fullWidth
              placeholder="Apple, Dell, HP, etc."
            />

            <FormTextField
              name="os"
              control={control}
              label="OS"
              fullWidth
              placeholder="Windows, macOS, iOS, etc."
            />

            <FormTags
              name="tags"
              control={control}
              label="Tags"
              placeholder="Press Enter to add tag"
            />
          </Box>
        </DialogContent>
        <DialogActions sx={sx.actions}>
          <Button onClick={onClose} sx={sx.button} type="button" disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={!isValid || isLoading} sx={sx.button}>
            {device ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
});

DeviceDialog.displayName = 'DeviceDialog';
