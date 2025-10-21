import { createSettingsDAL } from '../dal/settings.dal';
import { SettingsPartialSchema, SettingsPartialInput } from '../validators/settings.validator';

export const createUpdateSettingsByClientId = (settingsDAL = createSettingsDAL()) => {
  return async (clientId: number, payload: unknown) => {
    if (typeof clientId !== 'number' || isNaN(clientId)) throw new Error('Invalid clientId');

    // Validate partial payload - throws if invalid types
    const parsed = SettingsPartialSchema.parse(payload) as SettingsPartialInput;

    // Upsert merges the payload (clientId used as key)
    const updated = await settingsDAL.upsert(clientId, { ...parsed, clientId } as any);
    return updated;
  };
};