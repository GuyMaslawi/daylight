import React, { useCallback, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Tooltip,
  Switch,
  Box,
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import { Rule, RuleType, DeviceScopeMode, Protocol } from '../../../api/RulesApi/rulesApi';
import { format } from 'date-fns';
import { sx } from './RulesTable.sx';

interface RulesTableProps {
  rules: Rule[];
  onToggle: (ruleId: string) => void;
  onDelete: (ruleId: string) => void;
  onEdit: (rule: Rule) => void;
  loading?: boolean;
}

export const RulesTable: React.FC<RulesTableProps> = React.memo(({
  rules,
  onToggle,
  onDelete,
  onEdit,
  loading = false,
}) => {
  const formatTarget = useCallback((rule: Rule): string => {
    if (rule.type === RuleType.DOMAIN) {
      return rule.target.domains?.join(', ') || '-';
    }
    if (rule.type === RuleType.SERVICE) {
      const ports = rule.target.ports?.join(', ') || '-';
      const protocol = rule.target.protocol || Protocol.ANY;
      return `Ports: ${ports} (${protocol})`;
    }
    return '-';
  }, []);

  const formatDeviceScope = useCallback((rule: Rule): string => {
    if (rule.deviceScope.mode === DeviceScopeMode.ALL_DEVICES) {
      return 'All Devices';
    }
    const count = rule.deviceScope.deviceIds?.length || 0;
    return `${count} device${count !== 1 ? 's' : ''}`;
  }, []);

  return (
    <TableContainer component={Paper} sx={sx.container}>
      <Table sx={sx.table}>
        <TableHead>
          <TableRow>
            <TableCell sx={sx.headerCell}>Status</TableCell>
            <TableCell sx={sx.headerCell}>Name</TableCell>
            <TableCell sx={sx.headerCell}>Type</TableCell>
            <TableCell sx={sx.headerCell}>Target</TableCell>
            <TableCell sx={sx.headerCell}>Device Scope</TableCell>
            <TableCell sx={sx.headerCell}>Description</TableCell>
            <TableCell sx={sx.headerCell}>Created</TableCell>
            <TableCell sx={sx.headerCell} align="right">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rules.length === 0 && !loading ? (
            <TableRow>
              <TableCell colSpan={8} align="center" sx={sx.emptyCell}>
                No rules found
              </TableCell>
            </TableRow>
          ) : (
            rules.map((rule) => (
              <TableRow key={rule._id} hover sx={sx.row}>
                <TableCell sx={sx.cell}>
                  <Switch
                    checked={rule.enabled}
                    onChange={() => onToggle(rule._id)}
                    size="small"
                    disabled={loading}
                  />
                </TableCell>
                <TableCell sx={sx.cell}>{rule.name}</TableCell>
                <TableCell sx={sx.cell}>
                  <Chip
                    label={rule.type}
                    size="small"
                    color={rule.type === RuleType.DOMAIN ? 'primary' : 'secondary'}
                    sx={sx.typeChip}
                  />
                </TableCell>
                <TableCell sx={sx.cell}>
                  <Box sx={sx.targetContainer}>{formatTarget(rule)}</Box>
                </TableCell>
                <TableCell sx={sx.cell}>{formatDeviceScope(rule)}</TableCell>
                <TableCell sx={sx.cell}>
                  {rule.description || '-'}
                </TableCell>
                <TableCell sx={sx.cell}>
                  {rule.createdAt
                    ? format(new Date(rule.createdAt), 'MMM dd, yyyy')
                    : '-'}
                </TableCell>
                <TableCell align="right" sx={sx.cell}>
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      onClick={() => onEdit(rule)}
                      sx={sx.actionButton}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      onClick={() => onDelete(rule._id)}
                      sx={sx.actionButton}
                      color="error"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
});

RulesTable.displayName = 'RulesTable';

