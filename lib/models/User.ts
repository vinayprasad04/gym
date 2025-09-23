import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcrypt';

export interface IUser extends Document {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  password: string;
  planType: '1month' | '3month' | '6month' | '1year';
  startDate: Date;
  endDate: Date;
  isPaid: boolean;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: function(v: string) {
        return /^[6-9]\d{9}$/.test(v);
      },
      message: 'Phone number must be a valid 10-digit Indian mobile number'
    }
  },
  email: {
    type: String,
    optional: true,
    lowercase: true,
    validate: {
      validator: function(v: string) {
        return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: 'Please enter a valid email address'
    }
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  planType: {
    type: String,
    enum: ['1month', '3month', '6month', '1year'],
    required: true
  },
  startDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  endDate: {
    type: Date,
    required: true
  },
  isPaid: {
    type: Boolean,
    default: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  }
}, {
  timestamps: true
});

// Pre-save middleware to hash password
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

// Pre-save middleware to calculate endDate based on planType and startDate
UserSchema.pre('save', function(next) {
  if (this.isModified('planType') || this.isModified('startDate')) {
    const start = new Date(this.startDate);
    const end = new Date(start);

    switch (this.planType) {
      case '1month':
        end.setMonth(end.getMonth() + 1);
        break;
      case '3month':
        end.setMonth(end.getMonth() + 3);
        break;
      case '6month':
        end.setMonth(end.getMonth() + 6);
        break;
      case '1year':
        end.setFullYear(end.getFullYear() + 1);
        break;
    }

    this.endDate = end;
  }
  next();
});

// Method to compare passwords
UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

// Index for efficient queries
UserSchema.index({ phone: 1 });
UserSchema.index({ endDate: 1 });
UserSchema.index({ isPaid: 1 });
UserSchema.index({ planType: 1 });

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);