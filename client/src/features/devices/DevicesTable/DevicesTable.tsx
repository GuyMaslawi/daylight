import React, { useCallback, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Paper,
  Checkbox,
  Chip,
  IconButton,
  Tooltip,
  Box,
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import { Device } from '../../../api/DevicesApi/devicesApi';
import { format } from 'date-fns';
import { sx } from './DevicesTable.sx';

interface DevicesTableProps {
  devices: Device[];
  selected: string[];
  onSelect: (deviceId: string) => void;
  onSelectAll: (selected: boolean) => void;
  onDelete: (deviceId: string) => void;
  onEdit: (device: Device) => void;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort: (field: string) => void;
  loading?: boolean;
}

export const DevicesTable: React.FC<DevicesTableProps> = React.memo(({
  devices,
  selected,
  onSelect,
  onSelectAll,
  onDelete,
  onEdit,
  sortBy,
  sortOrder,
  onSort,
  loading = false,
}) => {
  const allSelected = useMemo(() => devices.length > 0 && selected.length === devices.length, [devices.length, selected.length]);
  const someSelected = useMemo(() => selected.length > 0 && selected.length < devices.length, [selected.length, devices.length]);

  const handleSort = useCallback((field: string) => {
    onSort(field);
  }, [onSort]);

  return (
    <TableContainer component={Paper} sx={sx.container}>
      <Table sx={sx.table}>
        <TableHead>
          <TableRow>
            <TableCell padding="checkbox" sx={sx.checkboxCell}>
              <Checkbox
                indeterminate={someSelected}
                checked={allSelected}
                onChange={(e) => onSelectAll(e.target.checked)}
                disabled={loading || devices.length === 0}
              />
            </TableCell>
            <TableCell sx={sx.headerCell}>
              <TableSortLabel
                active={sortBy === 'ip'}
                direction={sortBy === 'ip' ? sortOrder : 'asc'}
                onClick={() => handleSort('ip')}
              >
                IP Address
              </TableSortLabel>
            </TableCell>
            <TableCell sx={sx.headerCell}>
              <TableSortLabel
                active={sortBy === 'hostname'}
                direction={sortBy === 'hostname' ? sortOrder : 'asc'}
                onClick={() => handleSort('hostname')}
              >
                Hostname
              </TableSortLabel>
            </TableCell>
            <TableCell sx={sx.headerCell}>MAC Address</TableCell>
            <TableCell sx={sx.headerCell}>Vendor</TableCell>
            <TableCell sx={sx.headerCell}>OS</TableCell>
            <TableCell sx={sx.headerCell}>Tags</TableCell>
            <TableCell sx={sx.headerCell}>
              <TableSortLabel
                active={sortBy === 'lastSeenAt'}
                direction={sortBy === 'lastSeenAt' ? sortOrder : 'asc'}
                onClick={() => handleSort('lastSeenAt')}
              >
                Last Seen
              </TableSortLabel>
            </TableCell>
            <TableCell sx={sx.headerCell} align="right">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {devices.length === 0 && !loading ? (
            <TableRow>
              <TableCell colSpan={9} align="center" sx={sx.emptyCell}>
                No devices found
              </TableCell>
            </TableRow>
          ) : (
            devices.map((device) => (
              <TableRow
                key={device._id}
                hover
                selected={selected.includes(device._id)}
                sx={sx.row}
              >
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(device._id)}
                    onChange={() => onSelect(device._id)}
                  />
                </TableCell>
                <TableCell sx={sx.cell}>{device.ip}</TableCell>
                <TableCell sx={sx.cell}>{device.hostname || '-'}</TableCell>
                <TableCell sx={sx.cell}>{device.mac || '-'}</TableCell>
                <TableCell sx={sx.cell}>{device.vendor || '-'}</TableCell>
                <TableCell sx={sx.cell}>{device.os || '-'}</TableCell>
                <TableCell sx={sx.cell}>
                  {device.tags && device.tags.length > 0 ? (
                    <Box sx={sx.tagsContainer}>
                      {device.tags.slice(0, 2).map((tag) => (
                        <Chip key={tag} label={tag} size="small" sx={sx.tag} />
                      ))}
                      {device.tags.length > 2 && (
                        <Chip
                          label={`+${device.tags.length - 2}`}
                          size="small"
                          sx={sx.tag}
                        />
                      )}
                    </Box>
                  ) : (
                    '-'
                  )}
                </TableCell>
                <TableCell sx={sx.cell}>
                  {device.lastSeenAt
                    ? format(new Date(device.lastSeenAt), 'MMM dd, yyyy HH:mm')
                    : '-'}
                </TableCell>
                <TableCell align="right" sx={sx.cell}>
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      onClick={() => onEdit(device)}
                      sx={sx.actionButton}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      onClick={() => onDelete(device._id)}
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

DevicesTable.displayName = 'DevicesTable';

