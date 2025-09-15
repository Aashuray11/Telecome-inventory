import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'manager', 'staff'], default: 'staff' },
  disabled: { type: Boolean, default: false }
}, { timestamps: true });

userSchema.pre('save', async function(next){
  if(!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function(entered){
  return bcrypt.compare(entered, this.password);
};

export default mongoose.model('User', userSchema);
// NOTE: Removed accidental embedded seeding logic. Use a proper route or script if you
// need to create an initial admin user instead of importing this model inside itself.
