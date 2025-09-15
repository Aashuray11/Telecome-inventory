import React, { useEffect, useState } from 'react';
import { Paper, Typography, List, ListItem, ListItemText, Chip } from '@mui/material';
import api from '../utils/api.js';

export default function Alerts(){
  const [items, setItems] = useState([]);
  useEffect(()=>{ api.get('/reports/low-stock').then(res=> setItems(res.data)); },[]);

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" gutterBottom>Low Stock Alerts</Typography>
      <List>
        {items.map(i => (
          <ListItem key={i._id} divider secondaryAction={<Chip color="error" label={`${i.quantity}/${i.reorderLevel}`} /> }>
            <ListItemText primary={i.name} />
          </ListItem>
        ))}
        {!items.length && <Typography variant="body2">No low stock items. ✅</Typography>}
      </List>
    </Paper>
  );
}
