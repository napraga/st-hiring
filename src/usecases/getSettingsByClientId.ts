import { createSettingsDAL } from '../dal/settings.dal';
import { defaultSettings } from '../utils/defaultSettings';

export const createGetSettingsByClientId = (settingsDAL = createSettingsDAL()) => {
  return async (clientId: number) => {
    if (typeof clientId !== 'number' || isNaN(clientId)) throw new Error('Invalid clientId');
    const existing = await settingsDAL.findByClientId(clientId);
    if (existing) return existing;
    // Create default and save to Mongo
    const toCreate = { ...defaultSettings, clientId };
    const created = await settingsDAL.create(toCreate as any);
    return created;
  };
};