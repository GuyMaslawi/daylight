import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { rulesApi, Rule, CreateRuleDto, UpdateRuleDto } from './rulesApi';

export const useRules = (networkId: string | null) => {
  return useQuery({
    queryKey: ['rules', networkId],
    queryFn: () => (networkId ? rulesApi.getAll(networkId) : Promise.resolve([])),
    enabled: !!networkId,
  });
};

export const useRule = (networkId: string | null, ruleId: string | null) => {
  return useQuery({
    queryKey: ['rules', networkId, ruleId],
    queryFn: () =>
      networkId && ruleId ? rulesApi.getById(networkId, ruleId) : Promise.resolve(null),
    enabled: !!networkId && !!ruleId,
  });
};

export const useCreateRule = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ networkId, data }: { networkId: string; data: CreateRuleDto }) =>
      rulesApi.create(networkId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['rules', variables.networkId] });
    },
  });
};

export const useUpdateRule = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({
      networkId,
      id,
      data,
    }: {
      networkId: string;
      id: string;
      data: UpdateRuleDto;
    }) => rulesApi.update(networkId, id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['rules', variables.networkId] });
      queryClient.invalidateQueries({
        queryKey: ['rules', variables.networkId, variables.id],
      });
    },
  });
};

export const useToggleRule = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ networkId, id }: { networkId: string; id: string }) =>
      rulesApi.toggle(networkId, id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['rules', variables.networkId] });
      queryClient.invalidateQueries({
        queryKey: ['rules', variables.networkId, variables.id],
      });
    },
  });
};

export const useDeleteRule = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ networkId, id }: { networkId: string; id: string }) =>
      rulesApi.delete(networkId, id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['rules', variables.networkId] });
    },
  });
};

