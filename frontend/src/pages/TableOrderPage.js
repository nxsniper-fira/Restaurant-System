import React, { useEffect, useState } from "react";
import API from "../api";
import {
  Box, Typography, Grid, Card, CardMedia, CardContent, Button, Switch, TextField, CircularProgress
} from "@mui/material";
export default function TableOrderPage({ tableId }) {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", table: tableId });
  const [loading, setLoading] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    setLoading(true);
    API.get("/menu").then(res => setMenu(res.data)).finally(() => setLoading(false));
  }, []);
  const addToCart = (item) => {
    setCart(p => {
      const idx = p.findIndex(ci => ci.menuItem === item._id);
      if (idx > -1) {
        const newCart = [...p];
        newCart[idx].quantity += 1;
        return newCart;
      }
      return [...p, { menuItem: item._id, quantity: 1, name: item.name, price: item.price }];
    });
  };
  const handleOrder = async () => {
    setPlacing(true);
    try {
      const order = {
        items: cart.map(({ menuItem, quantity }) => ({ menuItem, quantity })),
        customer: form
      };
      await API.post("/orders", order);
      setMessage("Order placed!");
      setCart([]);
    } catch (err) {
      setMessage("Failed to place order");
    }
    setPlacing(false);
  };
  if (loading) return <CircularProgress />;
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>Menu</Typography>
      <Grid container spacing={2}>
        {menu.map(item => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <Card variant="outlined">
              <CardMedia sx={{ height: 120 }} image={item.imageUrl} title={item.name} />
              <CardContent>
                <Typography>{item.name}</Typography>
                <Typography>${item.price.toFixed(2)}</Typography>
                <Switch checked={item.available} disabled />
                <Button
                  disabled={!item.available}
                  onClick={() => addToCart(item)}
                  variant="contained"
                  sx={{ mt: 1, width: "100%" }}>
                  Add
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box mt={4}>
        <Typography variant="h6">Your Cart</Typography>
        {cart.map(ci => (
          <Typography key={ci.menuItem}>
            {ci.name} x {ci.quantity} (${(ci.price * ci.quantity).toFixed(2)})
          </Typography>
        ))}
        <Typography>
          Total: ${cart.reduce((s, ci) => s + ci.price * ci.quantity, 0).toFixed(2)}
        </Typography>
        <Box mt={2}>
          <TextField label="Your Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} sx={{ mr: 2 }} size="small" />
          <TextField label="Phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} sx={{ mr: 2 }} size="small" />
        </Box>
        <Button
          onClick={handleOrder}
          variant="contained"
          sx={{ mt: 2 }}
          disabled={cart.length === 0 || placing || !form.name}>
          Place Order
        </Button>
        <Typography color="success.main" mt={2}>{message}</Typography>
      </Box>
    </Box>
  );
}