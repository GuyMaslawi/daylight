import React, { useEffect, useCallback } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
} from '@mui/material';
import { Rule, RuleType, DeviceScopeMode, Protocol } from '../../../api/RulesApi/rulesApi';
import { useCreateRule, useUpdateRule } from '../../../api/RulesApi/useRules';
import { useDevices } from '../../../api/DevicesApi/useDevices';
import { FormTextField } from '../../../shared/components/FormTextField/FormTextField';
import { FormSelect } from '../../../shared/components/FormSelect/FormSelect';
import { FormSwitch } from '../../../shared/components/FormSwitch/FormSwitch';
import { DomainFields } from './DomainFields/DomainFields';
import { PortFields } from './PortFields/PortFields';
import { DeviceSelector } from './DeviceSelector/DeviceSelector';
import { ruleFormSchema, RuleFormData } from './RuleDialog.schema';
import { mapRuleToFormData, mapFormDataToRuleDto, getDefaultFormData } from './RuleDialog.utils';
import { sx } from './RuleDialog.sx';

interface RuleDialogProps {
  open: boolean;
  networkId: string;
  rule?: Rule;
  initialDeviceIds?: string[];
  onClose: () => void;
}

export const RuleDialog: React.FC<RuleDialogProps> = React.memo(({
  open,
  networkId,
  rule,
  initialDeviceIds,
  onClose,
}) => {
  const createRuleMutation = useCreateRule();
  const updateRuleMutation = useUpdateRule();

  const { data: devicesResponse } = useDevices(networkId, { limit: 1000 });
  const devices = devicesResponse?.data || [];

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isValid },
  } = useForm<RuleFormData>({
    resolver: zodResolver(ruleFormSchema),
    defaultValues: getDefaultFormData(),
    mode: 'onChange',
  });

  const domainFieldArray = useFieldArray({
    control,
    name: 'domains' as never,
  });
  const { fields: domainFields, append: appendDomain, remove: removeDomain } = domainFieldArray;

  const portFieldArray = useFieldArray({
    control,
    name: 'ports' as never,
  });
  const { fields: portFields, append: appendPort, remove: removePort } = portFieldArray;

  const type = watch('type');
  const deviceScopeMode = watch('deviceScopeMode');
  const deviceIds = watch('deviceIds');

  useEffect(() => {
    if (open) {
      reset(mapRuleToFormData(rule, initialDeviceIds));
    }
  }, [open, rule, initialDeviceIds, reset]);

  const onSubmit = useCallback(async (data: RuleFormData) => {
    try {
      const ruleData = mapFormDataToRuleDto(data);

      if (rule) {
        await updateRuleMutation.mutateAsync({
          networkId,
          id: rule._id,
          data: ruleData,
        });
      } else {
        await createRuleMutation.mutateAsync({
          networkId,
          data: ruleData,
        });
      }
      onClose();
    } catch (err) {
      console.error('Failed to save rule:', err);
    }
  }, [networkId, rule, createRuleMutation, updateRuleMutation, onClose]);

  const handleDeviceToggle = useCallback((deviceId: string) => {
    const currentIds = deviceIds || [];
    const newIds = currentIds.includes(deviceId)
      ? currentIds.filter((id) => id !== deviceId)
      : [...currentIds, deviceId];
    setValue('deviceIds', newIds, { shouldValidate: true });
  }, [deviceIds, setValue]);

  const isLoading = createRuleMutation.isPending || updateRuleMutation.isPending;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth sx={sx.dialog}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle sx={sx.title}>{rule ? 'Edit Rule' : 'Create Rule'}</DialogTitle>
        <DialogContent sx={sx.content}>
          <Box sx={sx.form}>
            <FormTextField name="name" control={control} label="Name" required fullWidth />

            <FormSwitch name="enabled" control={control} label="Enabled" />

            <FormSelect
              name="type"
              control={control}
              label="Type"
              options={[
                { value: RuleType.DOMAIN, label: 'Domain Blocking' },
                { value: RuleType.SERVICE, label: 'Service Blocking' },
              ]}
            />

            {type === RuleType.DOMAIN ? (
              <DomainFields
                control={control}
                fields={domainFields}
                onAppend={() => appendDomain('')}
                onRemove={removeDomain}
              />
            ) : (
              <>
                <PortFields
                  control={control}
                  fields={portFields}
                  onAppend={() => appendPort('')}
                  onRemove={removePort}
                />
                <FormSelect
                  name="protocol"
                  control={control}
                  label="Protocol"
                  options={[
                    { value: Protocol.TCP, label: 'TCP' },
                    { value: Protocol.UDP, label: 'UDP' },
                    { value: Protocol.ANY, label: 'ANY' },
                  ]}
                />
              </>
            )}

            <FormSelect
              name="deviceScopeMode"
              control={control}
              label="Device Scope"
              options={[
                { value: DeviceScopeMode.ALL_DEVICES, label: 'All Devices' },
                { value: DeviceScopeMode.INCLUDE, label: 'Specific Devices' },
              ]}
            />

            {deviceScopeMode === DeviceScopeMode.INCLUDE && (
              <DeviceSelector
                devices={devices}
                selectedIds={deviceIds || []}
                onToggle={handleDeviceToggle}
              />
            )}

            <FormTextField
              name="description"
              control={control}
              label="Description"
              fullWidth
              multiline
              rows={2}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={sx.actions}>
          <Button onClick={onClose} sx={sx.button} type="button" disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={!isValid || isLoading} sx={sx.button}>
            {rule ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
});

RuleDialog.displayName = 'RuleDialog';
