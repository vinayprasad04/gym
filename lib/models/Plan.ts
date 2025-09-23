import mongoose, { Document, Schema } from 'mongoose';

export interface IPlan extends Document {
  _id: string;
  name: string;
  durationInDays: number;
  price: number;
  benefits: string[];
}

const PlanSchema = new Schema<IPlan>({
  name: { type: String, required: true },
  durationInDays: { type: Number, required: true },
  price: { type: Number, required: true },
  benefits: [{ type: String }]
});

export default mongoose.models.Plan || mongoose.model<IPlan>('Plan', PlanSchema);