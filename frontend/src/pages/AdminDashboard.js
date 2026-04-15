import React, { useEffect, useState } from "react";
import API from "../api";
import {
  Box, Typography, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, Switch, Modal
} from "@mui/material";
const defaultMenu = { name: "", price: "", imageUrl: "", available: true };
export default function AdminDashboard() {
  const [menu, setMenu] = useState([]);
  const [open, setOpen] = useState(false);
  const [menuForm, setMenuForm] = useState(defaultMenu);
  const [analytics, setAnalytics] = useState({ totalRevenue: 0, orderCount: 0 });
  const fetchData = () => {
    API.get("/menu").then(r => setMenu(r.data));
    API.get("/orders/analytics").then(r => setAnalytics(r.data));
  };
  useEffect(fetchData, []);
  const saveMenu = async () => {
    if (menuForm._id) {
      await API.put(`/menu/${menuForm._id}`, menuForm);
    } else {
      await API.post(`/menu`, menuForm);
    }
    setOpen(false);
    setMenuForm(defaultMenu);
    fetchData();
  };
  const editItem = (item) => {
    setMenuForm(item); setOpen(true);
  }
  const toggleAvailability = async (item) => {
    await API.put(`/menu/${item._id}`, { ...item, available: !item.available });
    fetchData();
  };
  const deleteItem = async (id) => {
    await API.delete(`/menu/${id}`);
    fetchData();
  };
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" mb={2}>Admin Dashboard</Typography>
      <Typography>Total Revenue: ${analytics.totalRevenue.toFixed(2)}</Typography>
      <Typography>Orders: {analytics.orderCount}</Typography>
      <Button onClick={() => setOpen(true)} variant="contained" sx={{ mt: 2, mb:2 }}>Add Menu Item</Button>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell><TableCell>Price</TableCell>
            <TableCell>Available</TableCell><TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {menu.map(item => (
            <TableRow key={item._id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>${item.price.toFixed(2)}</TableCell>
              <TableCell>
                <Switch checked={item.available} onClick={() => toggleAvailability(item)} />
              </TableCell>
              <TableCell>
                <Button onClick={() => editItem(item)} size="small">Edit</Button>
                <Button onClick={() => deleteItem(item._id)} color="error" size="small">Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Modal open={open} onClose={() => { setOpen(false); setMenuForm(defaultMenu); }}>
        <Box sx={{ p: 4, bgcolor: "background.paper", mx: "auto", my: "10vh", width: 350, borderRadius: 2 }}>
          <Typography variant="h6">{menuForm._id ? "Edit" : "Add"} Menu Item</Typography>
          <TextField label="Name" value={menuForm.name} onChange={e => setMenuForm(f => ({ ...f, name: e.target.value }))} fullWidth margin="normal" />
          <TextField label="Price" type="number" value={menuForm.price} onChange={e => setMenuForm(f => ({ ...f, price: +e.target.value }))} fullWidth margin="normal" />
          <TextField label="Image URL" value={menuForm.imageUrl} onChange={e => setMenuForm(f => ({ ...f, imageUrl: e.target.value }))} fullWidth margin="normal" />
          <Switch checked={menuForm.available} onChange={e => setMenuForm(f => ({ ...f, available: e.target.checked }))} /> Available<br />
          <Button variant="contained" onClick={saveMenu} sx={{ mt: 2 }}>Save</Button>
        </Box>
      </Modal>
    </Box>
  );
}