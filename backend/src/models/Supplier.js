import mongoose from 'mongoose';

const supplierSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contactName: String,
  email: String,
  phone: String,
  address: String,
  notes: String,
  active: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Supplier', supplierSchema);
