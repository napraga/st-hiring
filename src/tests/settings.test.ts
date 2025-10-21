import request from 'supertest';
import { app } from '../app';
import mongoose from 'mongoose';
import { SettingsModel } from '../models/settings.model';

describe('Settings API', () => {
  const clientId = 101;

  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI as string);
    await SettingsModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  it('GET /settings/:clientId → crea documento por defecto si no existe', async () => {
    const res = await request(app).get(`/settings/${clientId}`).expect(200);
    expect(res.body.clientId).toBe(clientId);
  });

  it('PUT /settings/:clientId → actualiza campo válido', async () => {
    const payload = {
      paymentMethods: { cash: false, creditCard: true, comp: false },
    };

    const res = await request(app)
      .put(`/settings/${clientId}`)
      .send(payload)
      .expect(200);

    expect(res.body.paymentMethods.cash).toBe(false);
  });
});
