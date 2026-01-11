import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';
import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';
import { sx } from './FormTextField.sx';

interface FormTextFieldProps<T extends FieldValues> extends Omit<TextFieldProps, 'name' | 'control'> {
  name: FieldPath<T>;
  control: Control<T>;
}

export const FormTextField = React.memo(<T extends FieldValues>({
  name,
  control,
  ...textFieldProps
}: FormTextFieldProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          {...textFieldProps}
          error={!!error}
          helperText={error?.message}
          size="small"
          sx={sx.field}
        />
      )}
    />
  );
}) as <T extends FieldValues>(props: FormTextFieldProps<T>) => React.ReactElement;

FormTextField.displayName = 'FormTextField';

