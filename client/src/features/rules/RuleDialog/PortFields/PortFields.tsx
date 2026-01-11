import React from 'react';
import { Control, Controller } from 'react-hook-form';
import { Box, Button, IconButton, TextField } from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { RuleFormData } from '../RuleDialog.schema';
import { sx } from './PortFields.sx';

interface PortFieldsProps {
  control: Control<RuleFormData>;
  fields: Array<{ id: string }>;
  onAppend: () => void;
  onRemove: (index: number) => void;
}

export const PortFields = React.memo<PortFieldsProps>(({
  control,
  fields,
  onAppend,
  onRemove,
}) => {
  return (
    <Box sx={sx.field}>
      <Box sx={sx.label}>Ports</Box>
      {fields.map((field, index) => (
        <Box key={field.id} sx={sx.inputRow}>
          <Controller
            name={`ports.${index}`}
            control={control}
            render={({ field: fieldProps, fieldState: { error } }) => (
              <TextField
                {...fieldProps}
                placeholder="80"
                type="number"
                fullWidth
                size="small"
                error={!!error}
                helperText={error?.message}
              />
            )}
          />
          <IconButton
            onClick={() => onRemove(index)}
            disabled={fields.length === 1}
            type="button"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}
      <Button
        startIcon={<AddIcon />}
        onClick={onAppend}
        size="small"
        sx={sx.addButton}
        type="button"
      >
        Add Port
      </Button>
    </Box>
  );
});

PortFields.displayName = 'PortFields';

