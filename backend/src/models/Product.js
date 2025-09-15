import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  category: { type: String },
  quantity: { type: Number, required: true, default: 0 },
  reorderLevel: { type: Number, required: true, default: 10 },
  unit: { type: String, default: 'pcs' },
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier' },
  lastRestocked: { type: Date },
  notes: String
}, { timestamps: true });

productSchema.virtual('isLowStock').get(function(){
  return this.quantity <= this.reorderLevel;
});

export default mongoose.model('Product', productSchema);
