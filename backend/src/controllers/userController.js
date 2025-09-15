import User from '../models/User.js';

export const listUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if(!['admin','manager','staff'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    if(req.user._id.toString() === req.params.id && req.user.role !== role){
      return res.status(400).json({ message: 'Cannot change own role directly' });
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
    if(!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deactivateUser = async (req, res) => {
  try {
    if(req.user._id.toString() === req.params.id){
      return res.status(400).json({ message: 'Cannot deactivate yourself' });
    }
    const user = await User.findByIdAndUpdate(req.params.id, { disabled: true }, { new: true }).select('-password');
    if(!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deactivated', user });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
