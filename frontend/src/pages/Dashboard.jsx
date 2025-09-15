import React, { useEffect, useState } from 'react';
import { Grid, Paper, Typography, CircularProgress, Box, LinearProgress, Chip, List, ListItem, ListItemText, Divider } from '@mui/material';
import api from '../utils/api.js';

// Minimal, focused dashboard: key metrics, top categories (by quantity), low stock list
export default function Dashboard(){
  const [summary, setSummary] = useState(null);
  const [lowItems, setLowItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    let cancelled = false;
    (async ()=>{
      try {
        const [summaryRes, lowRes] = await Promise.all([
          api.get('/reports/summary'),
          api.get('/reports/low-stock')
        ]);
        if(!cancelled){
          setSummary(summaryRes.data);
          setLowItems(lowRes.data);
        }
      } catch (e) {
        if(!cancelled) setError(e.response?.data?.message || 'Failed to load dashboard');
      } finally { if(!cancelled) setLoading(false); }
    })();
    return ()=> { cancelled = true; };
  },[]);

  const global = summary?.global || {};
  // Always compute categories so hook order never changes (removed useMemo to avoid conditional hook ordering issue)
  const categories = (summary?.categoryStats || [])
    .map(c => ({ name: c.category || 'Uncategorized', qty: c.totalQuantity, items: c.totalItems, low: c.lowStockCount }))
    .sort((a,b)=> b.qty - a.qty)
    .slice(0,5);

  if(loading) return <Box sx={{ display:'flex', alignItems:'center', justifyContent:'center', height:200 }}><CircularProgress /></Box>;
  if(error) return <Paper sx={{ p:2 }}><Typography color="error" variant="body2">{error}</Typography></Paper>;

  const lowStockPercent = global.totalProducts ? Math.round((global.lowStock / global.totalProducts) * 100) : 0;

  return (
    <Grid container spacing={2}>
      {/* Metrics */}
      <Grid item xs={12} md={3}>
        <Paper sx={{ p:2 }}>
          <Typography variant="caption" color="text.secondary">Total Products</Typography>
          <Typography variant="h5" fontWeight={600}>{global.totalProducts || 0}</Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} md={3}>
        <Paper sx={{ p:2 }}>
          <Typography variant="caption" color="text.secondary">Total Quantity</Typography>
          <Typography variant="h5" fontWeight={600}>{global.totalQuantity || 0}</Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} md={3}>
        <Paper sx={{ p:2 }}>
          <Typography variant="caption" color="text.secondary">Low Stock Items</Typography>
          <Typography variant="h5" fontWeight={600}>{global.lowStock || 0}</Typography>
          <LinearProgress variant="determinate" value={lowStockPercent} sx={{ mt:1, height:6, borderRadius:2 }} />
          <Typography variant="caption" color="text.secondary">{lowStockPercent}% of products</Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} md={3}>
        <Paper sx={{ p:2 }}>
          <Typography variant="caption" color="text.secondary">Categories</Typography>
          <Typography variant="h5" fontWeight={600}>{summary?.categoryStats?.length || 0}</Typography>
        </Paper>
      </Grid>

      {/* Top Categories */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p:2, height:'100%', display:'flex', flexDirection:'column' }}>
          <Typography variant="subtitle1" gutterBottom>Top Categories (by quantity)</Typography>
          {categories.length === 0 && <Typography variant="caption">No category data.</Typography>}
          <List dense>
            {categories.map(cat => (
              <ListItem key={cat.name} divider>
                <ListItemText primary={cat.name} secondary={`${cat.items} items`} />
                <Chip label={cat.qty} size="small" />
              </ListItem>
            ))}
          </List>
          <Divider sx={{ mt:'auto' }} />
          <Typography variant="caption" color="text.secondary">Showing top {categories.length} categories.</Typography>
        </Paper>
      </Grid>

      {/* Low Stock */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p:2, height:'100%', display:'flex', flexDirection:'column' }}>
          <Typography variant="subtitle1" gutterBottom>Low Stock (Up to 8)</Typography>
          {lowItems.length === 0 && <Typography variant="caption">No low stock items. ✅</Typography>}
          <List dense sx={{ flexGrow:1 }}>
            {lowItems.slice(0,8).map(item => (
              <ListItem key={item._id} divider secondaryAction={<Chip color="error" size="small" label={`${item.quantity}/${item.reorderLevel}`} /> }>
                <ListItemText primary={item.name} secondary={item.sku} />
              </ListItem>
            ))}
          </List>
          <Divider sx={{ mt:'auto' }} />
          <Typography variant="caption" color="text.secondary">{lowItems.length} total low stock items.</Typography>
        </Paper>
      </Grid>
    </Grid>
  );
}
