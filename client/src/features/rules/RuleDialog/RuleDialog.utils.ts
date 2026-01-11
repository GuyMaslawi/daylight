import {
  Rule,
  RuleType,
  DeviceScopeMode,
  Protocol,
} from '../../../api/RulesApi/rulesApi';
import { RuleFormData } from './RuleDialog.schema';

export const getDefaultFormData = (): RuleFormData => ({
  name: '',
  enabled: true,
  type: RuleType.DOMAIN,
  description: '',
  domains: [''],
  ports: [''],
  protocol: Protocol.TCP,
  deviceScopeMode: DeviceScopeMode.ALL_DEVICES,
  deviceIds: [],
});

export const mapRuleToFormData = (rule?: Rule, initialDeviceIds?: string[]): RuleFormData => {
  if (rule) {
    return {
      name: rule.name,
      enabled: rule.enabled,
      type: rule.type,
      description: rule.description || '',
      domains:
        rule.type === RuleType.DOMAIN && rule.target.domains?.length
          ? rule.target.domains
          : [''],
      ports:
        rule.type === RuleType.SERVICE && rule.target.ports?.length
          ? rule.target.ports.map(String)
          : [''],
      protocol: rule.target.protocol || Protocol.TCP,
      deviceScopeMode: rule.deviceScope.mode,
      deviceIds: rule.deviceScope.deviceIds || [],
    };
  }

  if (initialDeviceIds) {
    return {
      name: '',
      enabled: true,
      type: RuleType.DOMAIN,
      description: '',
      domains: [''],
      ports: [''],
      protocol: Protocol.TCP,
      deviceScopeMode: DeviceScopeMode.INCLUDE,
      deviceIds: initialDeviceIds,
    };
  }

  return getDefaultFormData();
};

export const mapFormDataToRuleDto = (
  data: RuleFormData,
) => ({
  name: data.name.trim(),
  enabled: data.enabled,
  type: data.type,
  description: data.description?.trim() || undefined,
  target:
    data.type === RuleType.DOMAIN
      ? {
          domains: data.domains.filter((d) => d.trim()),
        }
      : {
          ports: data.ports.filter((p) => p.trim()).map(Number),
          protocol: data.protocol,
        },
  deviceScope: {
    mode: data.deviceScopeMode,
    deviceIds: data.deviceScopeMode === DeviceScopeMode.INCLUDE ? data.deviceIds : undefined,
  },
});

