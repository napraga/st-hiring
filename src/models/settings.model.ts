import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  clientId: number;
  deliveryMethods: Array<{
    name: string;
    enum: string;
    order: number;
    isDefault: boolean;
    selected: boolean;
  }>;
  fulfillmentFormat: {
    rfid: boolean;
    print: boolean;
  };
  printer: { id: string | null };
  printingFormat: { formatA: boolean; formatB: boolean };
  scanning: { scanManually: boolean; scanWhenComplete: boolean };
  paymentMethods: { cash: boolean; creditCard: boolean; comp: boolean };
  ticketDisplay: { leftInAllotment: boolean; soldOut: boolean };
  customerInfo: { active: boolean; basicInfo: boolean; addressInfo: boolean };
}

const SettingsSchema = new Schema<ISettings>({
  clientId: { type: Number, required: true },
  deliveryMethods: [
    {
      name: String,
      enum: String,
      order: Number,
      isDefault: Boolean,
      selected: Boolean
    }
  ],
  fulfillmentFormat: {
    rfid: Boolean,
    print: Boolean
  },
  printer: {
    id: { type: String, default: null }
  },
  printingFormat: {
    formatA: Boolean,
    formatB: Boolean
  },
  scanning: {
    scanManually: Boolean,
    scanWhenComplete: Boolean
  },
  paymentMethods: {
    cash: Boolean,
    creditCard: Boolean,
    comp: Boolean
  },
  ticketDisplay: {
    leftInAllotment: Boolean,
    soldOut: Boolean
  },
  customerInfo: {
    active: Boolean,
    basicInfo: Boolean,
    addressInfo: Boolean
  }
});

export const SettingsModel = mongoose.model<ISettings>('Settings', SettingsSchema);