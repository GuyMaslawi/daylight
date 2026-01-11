import React, { useState, useCallback } from 'react';
import { Box, Button, Typography, Alert } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { Rule } from '../../../api/RulesApi/rulesApi';
import { useRules, useToggleRule, useDeleteRule } from '../../../api/RulesApi/useRules';
import { RulesTable } from '../RulesTable/RulesTable';
import { LoadingState } from '../../../shared/components/LoadingState/LoadingState';
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog/ConfirmDialog';
import { RuleDialog } from '../RuleDialog/RuleDialog';
import { sx } from './RulesPage.sx';

interface RulesPageProps {
  networkId: string | null;
}

export const RulesPage: React.FC<RulesPageProps> = React.memo(({ networkId }) => {
  const [deleteDialog, setDeleteDialog] = useState<string | null>(null);
  const [editDialog, setEditDialog] = useState<Rule | null>(null);
  const [createDialog, setCreateDialog] = useState(false);

  const { data: rules = [], isLoading: loading, error } = useRules(networkId);
  const toggleRuleMutation = useToggleRule();
  const deleteRuleMutation = useDeleteRule();

  const handleToggle = useCallback((ruleId: string) => {
    if (!networkId) return;
    toggleRuleMutation.mutate({ networkId, id: ruleId });
  }, [networkId, toggleRuleMutation]);

  const handleDelete = useCallback((ruleId: string) => {
    if (!networkId) return;
    deleteRuleMutation.mutate(
      { networkId, id: ruleId },
      {
        onSuccess: () => {
          setDeleteDialog(null);
        },
      },
    );
  }, [networkId, deleteRuleMutation]);


  if (!networkId) {
    return (
      <Box sx={sx.emptyState}>
        <Typography variant="body1" color="text.secondary">
          Please select a network to view rules
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={sx.container}>
      <Box sx={sx.header}>
        <Typography variant="h5" sx={sx.title}>
          Rules ({rules.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setCreateDialog(true)}
          size="small"
          sx={sx.addButton}
        >
          Create Rule
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={sx.alert}>
          Failed to load rules
        </Alert>
      )}

      {loading && <LoadingState message="Loading rules..." />}

      {!loading && (
        <RulesTable
          rules={rules}
          onToggle={handleToggle}
          onDelete={(id: string) => setDeleteDialog(id)}
          onEdit={(rule: Rule) => setEditDialog(rule)}
        />
      )}

      <ConfirmDialog
        open={deleteDialog !== null}
        title="Delete Rule"
        message="Are you sure you want to delete this rule? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="error"
        onConfirm={() => {
          if (deleteDialog) handleDelete(deleteDialog);
        }}
        onCancel={() => setDeleteDialog(null)}
      />

      {createDialog && networkId && (
        <RuleDialog
          open={createDialog}
          networkId={networkId}
          onClose={() => setCreateDialog(false)}
        />
      )}

      {editDialog && networkId && (
        <RuleDialog
          open={!!editDialog}
          networkId={networkId}
          rule={editDialog}
          onClose={() => setEditDialog(null)}
        />
      )}
    </Box>
  );
});

RulesPage.displayName = 'RulesPage';

