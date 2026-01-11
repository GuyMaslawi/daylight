import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { networksApi, Network, CreateNetworkDto, UpdateNetworkDto } from './networksApi';

export const useNetworks = () => {
  return useQuery({
    queryKey: ['networks'],
    queryFn: () => networksApi.getAll(),
  });
};

export const useNetwork = (id: string | null) => {
  return useQuery({
    queryKey: ['networks', id],
    queryFn: () => (id ? networksApi.getById(id) : Promise.resolve(null)),
    enabled: !!id,
  });
};

export const useCreateNetwork = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateNetworkDto) => networksApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['networks'] });
    },
  });
};

export const useUpdateNetwork = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateNetworkDto }) =>
      networksApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['networks'] });
      queryClient.invalidateQueries({ queryKey: ['networks', variables.id] });
    },
  });
};

export const useDeleteNetwork = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => networksApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['networks'] });
    },
  });
};

