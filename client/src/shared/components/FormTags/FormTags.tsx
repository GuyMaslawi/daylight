import React, { useState, useCallback, useMemo } from 'react';
import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';
import { Box, TextField, Button, Chip } from '@mui/material';
import { sx } from './FormTags.sx';

interface FormTagsProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
}

export const FormTags = React.memo(<T extends FieldValues>({
  name,
  control,
  label = 'Tags',
  placeholder = 'Press Enter to add tag',
}: FormTagsProps<T>) => {
  const [tagInput, setTagInput] = useState('');

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const tags = useMemo(() => (field.value as string[]) || [], [field.value]);

        const handleAddTag = useCallback(() => {
          const tag = tagInput.trim();
          if (tag && !tags.includes(tag)) {
            field.onChange([...tags, tag]);
            setTagInput('');
          }
        }, [tagInput, tags, field]);

        const handleRemoveTag = useCallback((tagToRemove: string) => {
          field.onChange(tags.filter((tag) => tag !== tagToRemove));
        }, [tags, field]);

        const handleTagInputKeyPress = useCallback((e: React.KeyboardEvent) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleAddTag();
          }
        }, [handleAddTag]);

        return (
          <Box sx={sx.container}>
            <Box sx={sx.inputRow}>
              <TextField
                label={label}
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleTagInputKeyPress}
                fullWidth
                size="small"
                placeholder={placeholder}
                error={!!error}
                helperText={error?.message}
              />
              <Button onClick={handleAddTag} size="small" sx={sx.addButton} type="button">
                Add
              </Button>
            </Box>
            {tags.length > 0 && (
              <Box sx={sx.tagsContainer}>
                {tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    onDelete={() => handleRemoveTag(tag)}
                    size="small"
                    sx={sx.tag}
                  />
                ))}
              </Box>
            )}
          </Box>
        );
      }}
    />
  );
}) as <T extends FieldValues>(props: FormTagsProps<T>) => React.ReactElement;

FormTags.displayName = 'FormTags';
