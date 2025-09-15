import React, { useEffect, useState } from 'react';
import { Paper, Typography, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Dialog, DialogContent, DialogActions, DialogTitle, TextField, Tooltip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../utils/api.js';

export default function Suppliers(){
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:'', contactName:'', email:'', phone:'', address:'' });

  const load = ()=> api.get('/suppliers').then(res=> setRows(res.data));
  useEffect(()=>{ load(); },[]);

  const save = async () => {
    if(editing) await api.put(`/suppliers/${editing._id}`, form); else await api.post('/suppliers', form);
    setOpen(false); setEditing(null); setForm({ name:'', contactName:'', email:'', phone:'', address:'' }); load();
  };

  const del = async (row) => { if(window.confirm('Delete supplier?')) { await api.delete(`/suppliers/${row._id}`); load(); }};

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" gutterBottom>Suppliers</Typography>
      <Button startIcon={<AddIcon />} variant="contained" onClick={()=> setOpen(true)}>Add</Button>
      <TableContainer sx={{ mt:2 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(r => (
              <TableRow key={r._id}>
                <TableCell>{r.name}</TableCell>
                <TableCell>{r.contactName}</TableCell>
                <TableCell>{r.email}</TableCell>
                <TableCell>{r.phone}</TableCell>
                <TableCell>
                  <Tooltip title="Edit"><IconButton size="small" onClick={()=> { setEditing(r); setForm(r); setOpen(true); }}><EditIcon fontSize="inherit" /></IconButton></Tooltip>
                  <Tooltip title="Delete"><IconButton size="small" color="error" onClick={()=> del(r)}><DeleteIcon fontSize="inherit" /></IconButton></Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={()=> { setOpen(false); setEditing(null); }} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? 'Edit Supplier' : 'Add Supplier'}</DialogTitle>
        <DialogContent sx={{ display:'flex', flexDirection:'column', gap:2, mt:1 }}>
          {['name','contactName','email','phone','address'].map(f => (
            <TextField key={f} label={f.toUpperCase()} value={form[f] || ''} onChange={e=> setForm({...form, [f]: e.target.value})} required={f==='name'} />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={()=> { setOpen(false); setEditing(null); }}>Cancel</Button>
          <Button variant="contained" onClick={save}>Save</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
