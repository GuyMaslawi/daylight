import { Control, FieldPath, FieldValues } from 'react-hook-form';

export interface FormFieldProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
}

export interface FormSelectOption {
  value: string | number;
  label: string;
}

export interface FormFieldArrayField {
  id: string;
}

