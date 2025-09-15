import React, { useEffect, useState } from 'react';
import { Paper, Typography, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Tooltip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';
import api from '../utils/api.js';
import { useFlash } from '../context/FlashContext.jsx';
import Papa from 'papaparse';

export default function Inventory(){
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:'', sku:'', category:'', quantity:0, reorderLevel:10, unit:'pcs' });
  const flash = useFlash();

  const load = ()=> api.get('/products').then(res=> setItems(res.data));
  useEffect(()=>{ load(); },[]);

  const handleSave = async () => {
    try {
      if (editing) { 
        await api.put(`/products/${editing._id}`, form); 
        flash?.success(`Updated: ${form.name}`, { position:'top' });
      } else { 
        await api.post('/products', form); 
        flash?.success('Product added');
      }
      setOpen(false); setEditing(null); setForm({ name:'', sku:'', category:'', quantity:0, reorderLevel:10, unit:'pcs' });
      load();
    } catch(err){
      flash?.error(err.response?.data?.message || 'Save failed');
    }
  };

  const handleEdit = (row) => { setEditing(row); setForm({ ...row, supplier: row.supplier?._id }); setOpen(true); };
  const handleDelete = async (row) => { 
    if(window.confirm('Delete item?')) { 
      try { 
        await api.delete(`/products/${row._id}`); 
  flash?.info('Product deleted', { position:'top' });
        load(); 
      } catch(err){
        flash?.error(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  const exportCSV = () => {
    const csv = Papa.unparse(items.map(i=> ({ Name: i.name, SKU: i.sku, Category: i.category, Quantity: i.quantity, ReorderLevel: i.reorderLevel, Unit: i.unit })));
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob); const link = document.createElement('a');
    link.href = url; link.download = 'inventory.csv'; link.click(); URL.revokeObjectURL(url);
  };

  const lowStockStyle = (row) => row.quantity <= row.reorderLevel ? { color: 'error.main', fontWeight: 600 } : {};

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" gutterBottom>Inventory</Typography>
      <Button variant="contained" startIcon={<AddIcon />} sx={{ mr:1 }} onClick={()=> setOpen(true)}>Add</Button>
      <Button variant="outlined" startIcon={<DownloadIcon />} onClick={exportCSV}>Export CSV</Button>
      <TableContainer sx={{ mt:2 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Qty</TableCell>
              <TableCell align="right">Reorder</TableCell>
              <TableCell>Unit</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map(row => (
              <TableRow key={row._id} sx={ row.quantity <= row.reorderLevel ? { bgcolor: 'rgba(255,0,0,0.08)' } : {} }>
                <TableCell sx={lowStockStyle(row)}>{row.name}</TableCell>
                <TableCell>{row.sku}</TableCell>
                <TableCell>{row.category}</TableCell>
                <TableCell align="right" sx={lowStockStyle(row)}>{row.quantity}</TableCell>
                <TableCell align="right">{row.reorderLevel}</TableCell>
                <TableCell>{row.unit}</TableCell>
                <TableCell>
                  <Tooltip title="Edit"><IconButton size="small" onClick={()=> handleEdit(row)}><EditIcon fontSize="inherit" /></IconButton></Tooltip>
                  <Tooltip title="Delete"><IconButton size="small" color="error" onClick={()=> handleDelete(row)}><DeleteIcon fontSize="inherit" /></IconButton></Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={()=> { setOpen(false); setEditing(null); }} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? 'Edit Product' : 'Add Product'}</DialogTitle>
        <DialogContent sx={{ display:'flex', flexDirection:'column', gap:2, mt:1 }}>
          {['name','sku','category','unit'].map(f => (
            <TextField key={f} label={f.toUpperCase()} value={form[f]} onChange={e=> setForm({...form, [f]: e.target.value})} required={['name','sku'].includes(f)} />
          ))}
          <TextField label="Quantity" type="number" value={form.quantity} onChange={e=> setForm({...form, quantity: +e.target.value})} />
            <TextField label="Reorder Level" type="number" value={form.reorderLevel} onChange={e=> setForm({...form, reorderLevel: +e.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={()=> { setOpen(false); setEditing(null); }}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
