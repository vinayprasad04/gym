import mongoose, { Document, Schema } from 'mongoose';

export interface IInvoice extends Document {
  _id: string;
  invoiceId: string;
  userId: string;
  planId: string;
  price: number;
  status: 'pending' | 'paid' | 'cancelled' | 'expired';
  createdAt: Date;
  paidAt?: Date;
  expiresAt: Date;
}

const InvoiceSchema = new Schema<IInvoice>({
  invoiceId: { type: String, required: true, unique: true },
  userId: { type: String, required: true, ref: 'User' },
  planId: { type: String, required: true, ref: 'Plan' },
  price: { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'paid', 'cancelled', 'expired'],
    default: 'pending'
  },
  createdAt: { type: Date, default: Date.now },
  paidAt: { type: Date },
  expiresAt: { type: Date, required: true }
});

export default mongoose.models.Invoice || mongoose.model<IInvoice>('Invoice', InvoiceSchema);