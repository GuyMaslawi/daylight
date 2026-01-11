import React from 'react';
import { RuleDialog } from '../../rules/RuleDialog/RuleDialog';

interface CreateRuleDialogProps {
  open: boolean;
  networkId: string | null;
  deviceIds: string[];
  onClose: () => void;
  onSave: () => void;
}

export const CreateRuleDialog: React.FC<CreateRuleDialogProps> = React.memo(({
  open,
  networkId,
  deviceIds,
  onClose,
  onSave,
}) => {
  if (!networkId) {
    return null;
  }

  return (
    <RuleDialog
      open={open}
      networkId={networkId}
      initialDeviceIds={deviceIds}
      onClose={onClose}
      onSave={onSave}
    />
  );
});

CreateRuleDialog.displayName = 'CreateRuleDialog';

