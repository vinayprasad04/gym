import mongoose, { Document, Schema } from 'mongoose';

export interface IAlert extends Document {
  _id: string;
  invoiceId: string;
  userId: string;
  type: string;
  message: string;
  createdAt: Date;
  status: 'pending' | 'sent' | 'failed';
}

const AlertSchema = new Schema<IAlert>({
  invoiceId: { type: String, required: true, ref: 'Invoice' },
  userId: { type: String, required: true, ref: 'User' },
  type: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['pending', 'sent', 'failed'], default: 'pending' }
});

export default mongoose.models.Alert || mongoose.model<IAlert>('Alert', AlertSchema);