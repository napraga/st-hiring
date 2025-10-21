import { SettingsModel, ISettings } from '../models/settings.model';

export const createSettingsDAL = () => {
  const findByClientId = async (clientId: number): Promise<ISettings | null> => {
    return SettingsModel.findOne({ clientId }).lean().exec() as unknown as Promise<ISettings | null>;
  };

  const create = async (doc: Partial<ISettings> & { clientId: number }): Promise<ISettings> => {
    const created = await SettingsModel.create(doc);
    return created.toObject() as ISettings;
  };

  const upsert = async (clientId: number, data: Partial<ISettings>): Promise<ISettings | null> => {
    const res = await SettingsModel.findOneAndUpdate({ clientId }, data, { upsert: true, new: true }).lean().exec();
    return res as unknown as ISettings | null;
  };

  return { findByClientId, create, upsert };
};