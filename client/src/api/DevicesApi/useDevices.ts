import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  devicesApi,
  QueryDevicesDto,
  CreateDeviceDto,
} from './devicesApi';

export const useDevices = (networkId: string | null, query: QueryDevicesDto = {}) => {
  return useQuery({
    queryKey: ['devices', networkId, query],
    queryFn: () => (networkId ? devicesApi.getAll(networkId, query) : Promise.resolve(null)),
    enabled: !!networkId,
  });
};

export const useDevice = (networkId: string | null, deviceId: string | null) => {
  return useQuery({
    queryKey: ['devices', networkId, deviceId],
    queryFn: () =>
      networkId && deviceId
        ? devicesApi.getById(networkId, deviceId)
        : Promise.resolve(null),
    enabled: !!networkId && !!deviceId,
  });
};

export const useCreateDevice = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ networkId, data }: { networkId: string; data: CreateDeviceDto }) =>
      devicesApi.create(networkId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['devices', variables.networkId] });
    },
  });
};

export const useCreateBulkDevices = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({
      networkId,
      devices,
    }: {
      networkId: string;
      devices: CreateDeviceDto[];
    }) => devicesApi.createBulk(networkId, devices),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['devices', variables.networkId] });
    },
  });
};

export const useUpdateDevice = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({
      networkId,
      id,
      data,
    }: {
      networkId: string;
      id: string;
      data: Partial<CreateDeviceDto>;
    }) => devicesApi.update(networkId, id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['devices', variables.networkId] });
      queryClient.invalidateQueries({
        queryKey: ['devices', variables.networkId, variables.id],
      });
    },
  });
};

export const useDeleteDevice = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ networkId, id }: { networkId: string; id: string }) =>
      devicesApi.delete(networkId, id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['devices', variables.networkId] });
    },
  });
};

