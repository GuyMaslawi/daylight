import React, { useState, useCallback, useMemo } from 'react';
import { Box, Alert, Typography } from '@mui/material';
import { Device, QueryDevicesDto } from '../../../api/DevicesApi/devicesApi';
import { useDevices, useDeleteDevice } from '../../../api/DevicesApi/useDevices';
import { DevicesTable } from '../DevicesTable/DevicesTable';
import { DeviceFilters } from '../DeviceFilters/DeviceFilters';
import { LoadingState } from '../../../shared/components/LoadingState/LoadingState';
import { UseDebouncedValue } from '../../../shared/hooks/UseDebouncedValue/UseDebouncedValue';
import { DevicesPageHeader } from './components/DevicesPageHeader/DevicesPageHeader';
import { DevicesPageActions } from './components/DevicesPageActions/DevicesPageActions';
import { DevicesPagePagination } from './components/DevicesPagePagination/DevicesPagePagination';
import { DevicesPageDialogs } from './components/DevicesPageDialogs/DevicesPageDialogs';
import { sx } from './DevicesPage.sx';

interface DevicesPageProps {
  networkId: string | null;
  onCreateRule?: (deviceIds: string[]) => void;
}

export const DevicesPage: React.FC<DevicesPageProps> = React.memo(({ networkId, onCreateRule }) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
  });
  const [filters, setFilters] = useState<QueryDevicesDto>({
    page: 1,
    limit: 20,
  });
  const [sortBy, setSortBy] = useState<string>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [deleteDialog, setDeleteDialog] = useState<string | null>(null);
  const [deviceDialog, setDeviceDialog] = useState<Device | null>(null);
  const [createDialog, setCreateDialog] = useState(false);

  const debouncedSearch = UseDebouncedValue(filters.search, 300);

  const query = useMemo<QueryDevicesDto>(() => ({
    ...filters,
    search: debouncedSearch,
    page: pagination.page,
    limit: pagination.limit,
    sortBy,
    sortOrder,
  }), [filters, debouncedSearch, pagination.page, pagination.limit, sortBy, sortOrder]);

  const { data: devicesResponse, isLoading: loading, error } = useDevices(networkId, query);
  const deleteDeviceMutation = useDeleteDevice();

  const devices = useMemo(() => devicesResponse?.data || [], [devicesResponse?.data]);
  
  const paginationData = useMemo(() => devicesResponse ? {
    total: devicesResponse.total,
    totalPages: devicesResponse.totalPages,
    page: devicesResponse.page,
    limit: devicesResponse.limit,
  } : { total: 0, totalPages: 0, page: 1, limit: 20 }, [devicesResponse]);

  const handleFilterChange = useCallback((newFilters: QueryDevicesDto) => {
    setFilters({ ...newFilters, page: 1, limit: pagination.limit });
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, [pagination.limit]);

  const handleFilterReset = useCallback(() => {
    setFilters({ page: 1, limit: 20 });
    setPagination({ page: 1, limit: 20 });
  }, []);

  const handlePageChange = useCallback((_: React.ChangeEvent<unknown>, page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  }, []);

  const handleSort = useCallback((field: string) => {
    if (sortBy === field) {
      setSortOrder((prevOrder) => prevOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  }, [sortBy]);

  const handleSelect = useCallback((deviceId: string) => {
    setSelected((prev) =>
      prev.includes(deviceId) ? prev.filter((id) => id !== deviceId) : [...prev, deviceId]
    );
  }, []);

  const handleSelectAll = useCallback((selected: boolean) => {
    setSelected(selected ? devices.map((d) => d._id) : []);
  }, [devices]);

  const handleDelete = useCallback(async (deviceId: string) => {
    if (!networkId) return;

    deleteDeviceMutation.mutate(
      { networkId, id: deviceId },
      {
        onSuccess: () => {
          setSelected((prev) => prev.filter((id) => id !== deviceId));
        },
      },
    );
    setDeleteDialog(null);
  }, [networkId, deleteDeviceMutation]);

  const handleBulkDelete = useCallback(async () => {
    if (!networkId || selected.length === 0) return;

    await Promise.all(
      selected.map((id) =>
        deleteDeviceMutation.mutateAsync({ networkId, id }),
      ),
    );
    setSelected([]);
  }, [networkId, selected, deleteDeviceMutation]);

  if (!networkId) {
    return (
      <Box sx={sx.emptyState}>
        <Typography variant="body1" color="text.secondary">
          Please select a network to view devices
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={sx.container}>
      <DevicesPageHeader
        total={paginationData.total}
        actions={
          <DevicesPageActions
            selectedCount={selected.length}
            onCreateRule={onCreateRule}
            onBulkDelete={handleBulkDelete}
            onCreate={() => setCreateDialog(true)}
            selectedDeviceIds={selected}
          />
        }
      />

      {error && (
        <Alert severity="error" sx={sx.alert}>
          Failed to load devices
        </Alert>
      )}

      <DeviceFilters
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleFilterReset}
      />

      {loading && <LoadingState message="Loading devices..." />}

      {!loading && (
        <>
          <DevicesTable
            devices={devices}
            selected={selected}
            onSelect={handleSelect}
            onSelectAll={handleSelectAll}
            onDelete={handleDelete}
            onEdit={(device: Device) => setDeviceDialog(device)}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
          />

          <DevicesPagePagination
            totalPages={paginationData.totalPages}
            page={pagination.page}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {networkId && (
        <DevicesPageDialogs
          networkId={networkId}
          deleteDialog={deleteDialog}
          deviceDialog={deviceDialog}
          createDialog={createDialog}
          onDelete={(id: string) => setDeleteDialog(id)}
          onCloseDeleteDialog={() => setDeleteDialog(null)}
          onCloseCreateDialog={() => setCreateDialog(false)}
          onCloseEditDialog={() => setDeviceDialog(null)}
        />
      )}
    </Box>
  );
});

DevicesPage.displayName = 'DevicesPage';

