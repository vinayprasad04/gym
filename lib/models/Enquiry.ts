import mongoose, { Document, Schema } from 'mongoose';

// A contact-form submission from the public website.
export interface IEnquiry extends Document {
  name: string;
  phone: string;
  email?: string;
  interest: string;
  preferredTime?: string;
  message?: string;
  status: 'new' | 'contacted' | 'joined' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    interest: { type: String, required: true },
    preferredTime: { type: String },
    message: { type: String, maxlength: 2000 },
    status: { type: String, enum: ['new', 'contacted', 'joined', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

EnquirySchema.index({ createdAt: -1 });

export default mongoose.models.Enquiry || mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
