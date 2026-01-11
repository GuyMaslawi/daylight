import React, { useCallback } from 'react';
import { useFieldArray, Control, FieldPath, FieldValues } from 'react-hook-form';
import { Box, IconButton, Button } from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { sx } from './FormFieldArray.sx';

interface FormFieldArrayProps<T extends FieldValues, K extends FieldPath<T>> {
  control: Control<T>;
  name: K;
  renderField: (index: number, field: { id: string }, onRemove: () => void) => React.ReactNode;
  onAdd?: () => void;
  addLabel?: string;
  minItems?: number;
  maxItems?: number;
}

export const FormFieldArray = React.memo(<T extends FieldValues, K extends FieldPath<T>>({
  control,
  name,
  renderField,
  onAdd,
  addLabel = 'Add Item',
  minItems = 1,
  maxItems,
}: FormFieldArrayProps<T, K>) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: name as any,
  });

  const handleAdd = useCallback(() => {
    if (!maxItems || fields.length < maxItems) {
      append('' as any);
      onAdd?.();
    }
  }, [maxItems, fields.length, append, onAdd]);

  const handleRemove = useCallback((index: number) => {
    if (fields.length > minItems) {
      remove(index);
    }
  }, [fields.length, minItems, remove]);

  return (
    <Box sx={sx.container}>
      {fields.map((field, index) => (
        <Box key={field.id} sx={sx.fieldRow}>
          {renderField(index, field, () => handleRemove(index))}
          <IconButton
            onClick={() => handleRemove(index)}
            disabled={fields.length <= minItems}
            type="button"
            sx={sx.deleteButton}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}
      {(!maxItems || fields.length < maxItems) && (
        <Button
          startIcon={<AddIcon />}
          onClick={handleAdd}
          size="small"
          sx={sx.addButton}
          type="button"
        >
          {addLabel}
        </Button>
      )}
    </Box>
  );
}) as <T extends FieldValues, K extends FieldPath<T>>(props: FormFieldArrayProps<T, K>) => React.ReactElement;

FormFieldArray.displayName = 'FormFieldArray';

