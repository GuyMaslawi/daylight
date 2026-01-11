import React from 'react';
import { Control, Controller } from 'react-hook-form';
import { Box, Button, IconButton, TextField } from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { RuleFormData } from '../RuleDialog.schema';
import { sx } from './DomainFields.sx';

interface DomainFieldsProps {
  control: Control<RuleFormData>;
  fields: Array<{ id: string }>;
  onAppend: () => void;
  onRemove: (index: number) => void;
}

export const DomainFields = React.memo<DomainFieldsProps>(({
  control,
  fields,
  onAppend,
  onRemove,
}) => {
  return (
    <Box sx={sx.field}>
      <Box sx={sx.label}>Domains</Box>
      {fields.map((field, index) => (
        <Box key={field.id} sx={sx.inputRow}>
          <Controller
            name={`domains.${index}`}
            control={control}
            render={({ field: fieldProps, fieldState: { error } }) => (
              <TextField
                {...fieldProps}
                placeholder="example.com"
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
        Add Domain
      </Button>
    </Box>
  );
});

DomainFields.displayName = 'DomainFields';

