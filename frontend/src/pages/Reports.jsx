import React, { useEffect, useState } from 'react';
import { Paper, Typography, Grid, CircularProgress } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../utils/api.js';

const COLORS = ['#1976d2', '#ff9800', '#4caf50', '#9c27b0', '#f44336'];

export default function Reports(){
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    api.get('/reports/summary').then(res=> setData(res.data)).finally(()=> setLoading(false));
  },[]);

  if(loading) return <CircularProgress />;

  const categoryData = data.categoryStats.map(c => ({ category: c.category || 'Uncategorized', quantity: c.totalQuantity, lowStock: c.lowStockCount }));

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" gutterBottom>Reports</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Typography variant="subtitle1">Quantity by Category</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <XAxis dataKey="category" angle={-20} textAnchor="end" height={60} interval={0} />
              <YAxis />
              <RTooltip />
              <Bar dataKey="quantity" fill="#1976d2" />
            </BarChart>
          </ResponsiveContainer>
        </Grid>
        <Grid item xs={12} md={5}>
          <Typography variant="subtitle1">Low Stock Distribution</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryData} dataKey="lowStock" nameKey="category" label>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RTooltip />
            </PieChart>
          </ResponsiveContainer>
        </Grid>
      </Grid>
    </Paper>
  );
}
