import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';

import authRoutes from './src/routes/authRoutes.js';
import productRoutes from './src/routes/productRoutes.js';
import supplierRoutes from './src/routes/supplierRoutes.js';
import reportRoutes from './src/routes/reportRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import User from './src/models/User.js';

import { notFound, errorHandler } from './src/middleware/errorMiddleware.js';
import { connectDB } from './src/config/db.js';

dotenv.config();

const app = express();

// Security & basic middleware
app.use(helmet());
app.use(cors({ origin: '*'}));
app.use(express.json());
app.use(morgan('dev'));

// Rate limiting for auth/login endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api/auth', authLimiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req,res)=>{
  res.json({ status: 'OK', message: 'Telecom Inventory API running'});
});

// 404 + Error middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Ensure an initial admin user exists (only when user collection is empty)
async function ensureInitialAdmin(){
  try {
    const count = await User.countDocuments();
    if(count === 0){
      const email = process.env.INIT_ADMIN_EMAIL || 'admin@example.com';
      const password = process.env.INIT_ADMIN_PASSWORD || 'Aashu@123';
      await User.create({ name: 'Admin', email, password, role: 'admin' });
      console.log(`\n[INIT] Default admin created -> email: ${email} password: ${password}`);
      console.log('[INIT] Change INIT_ADMIN_PASSWORD or update the user immediately in production.');
    }
  } catch(err){
    console.error('Failed to ensure initial admin:', err.message);
  }
}

// Connect DB then start server
connectDB().then(async ()=>{
  await ensureInitialAdmin();
  app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
}).catch(err=>{
  console.error('Failed to start server', err);
  process.exit(1);
});
