import Product from '../models/Product.js';

export const inventorySummary = async (req, res) => {
  try {
    const pipeline = [
      { $group: {
          _id: '$category',
          totalItems: { $sum: 1 },
          totalQuantity: { $sum: '$quantity' },
          lowStockCount: { $sum: { $cond: [{ $lte: ['$quantity', '$reorderLevel'] }, 1, 0] } }
      }},
      { $project: {
          category: '$_id',
          totalItems: 1,
          totalQuantity: 1,
          lowStockCount: 1,
          _id: 0
      }}
    ];
    const categoryStats = await Product.aggregate(pipeline);

    const globalStats = await Product.aggregate([
      { $group: { _id: null, totalProducts: { $sum: 1 }, totalQuantity: { $sum: '$quantity' }, lowStock: { $sum: { $cond: [{ $lte: ['$quantity', '$reorderLevel'] }, 1, 0] } } } },
      { $project: { _id: 0 } }
    ]);

    res.json({ categoryStats, global: globalStats[0] || {} });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const lowStock = async (req, res) => {
  try {
    const items = await Product.find({ $expr: { $lte: ['$quantity', '$reorderLevel'] } }).select('name quantity reorderLevel');
    res.json(items);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
