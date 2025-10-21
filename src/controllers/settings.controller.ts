import express from 'express';
import { createGetSettingsByClientId } from '../usecases/getSettingsByClientId';
import { createUpdateSettingsByClientId } from '../usecases/updateSettingsByClientId';
import { createSettingsDAL } from '../dal/settings.dal';

const router = express.Router();
const dal = createSettingsDAL();
const getSettings = createGetSettingsByClientId(dal);
const updateSettings = createUpdateSettingsByClientId(dal);

router.get('/:clientId', async (req, res) => {
  try {
    const clientId = Number(req.params.clientId);
    const settings = await getSettings(clientId);
    res.status(200).json(settings);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:clientId', async (req, res) => {
  try {
    const clientId = Number(req.params.clientId);
    const updated = await updateSettings(clientId, req.body);
    res.status(200).json(updated);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;