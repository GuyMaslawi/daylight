import React from 'react';
import { FormControlLabel, Switch, SwitchProps } from '@mui/material';
import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';
import { sx } from './FormSwitch.sx';

interface FormSwitchProps<T extends FieldValues> extends Omit<SwitchProps, 'name' | 'control'> {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
}

export const FormSwitch = React.memo(<T extends FieldValues>({
  name,
  control,
  label,
  ...switchProps
}: FormSwitchProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel
          control={<Switch {...field} {...switchProps} checked={field.value} />}
          label={label}
          sx={sx.field}
        />
      )}
    />
  );
}) as <T extends FieldValues>(props: FormSwitchProps<T>) => React.ReactElement;

FormSwitch.displayName = 'FormSwitch';

