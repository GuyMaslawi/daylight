import React from 'react';
import { FormControl, InputLabel, Select, SelectProps, MenuItem, FormHelperText } from '@mui/material';
import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';
import { FormSelectOption } from '../../types';
import { sx } from './FormSelect.sx';

interface FormSelectProps<T extends FieldValues> extends Omit<SelectProps, 'name' | 'control'> {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  options: FormSelectOption[];
}

export const FormSelect = React.memo(<T extends FieldValues>({
  name,
  control,
  label,
  options,
  ...selectProps
}: FormSelectProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl fullWidth error={!!error} size="small" sx={sx.field}>
          <InputLabel>{label}</InputLabel>
          <Select {...field} {...selectProps} label={label}>
            {options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          {error && <FormHelperText>{error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  );
}) as <T extends FieldValues>(props: FormSelectProps<T>) => React.ReactElement;

FormSelect.displayName = 'FormSelect';

