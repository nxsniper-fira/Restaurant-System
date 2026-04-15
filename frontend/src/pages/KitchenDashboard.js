import React, { useEffect, useState, useCallback } from "react";
import API from "../api";
import useSocket from "../hooks/useSocket";
import { Box, Typography, Card, CardContent, Button, Grid } from "@mui/material";
export default function KitchenDashboard() {
  const [orders, setOrders] = useState([]);
  const fetchOrders = useCallback(() =>
    API.get("/orders").then(r => setOrders(r.data)), []);
  useEffect(() => { fetchOrders(); }, [fetchOrders]);
  useSocket("newOrder", fetchOrders);
  useSocket("orderStatusUpdate", fetchOrders);
  const updateStatus = async (order, status) => {
    await API.put(`/orders/${order._id}/status`, { status });
    fetchOrders();
  };
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4">Kitchen Dashboard</Typography>
      <Grid container spacing={2} mt={2}>
        {orders.filter(o => o.status !== "Completed").map(order => (
          <Grid item xs={12} sm={6} md={4} key={order._id}>
            <Card>
              <CardContent>
                <Typography>Table: {order.customer.table}</Typography>
                <Typography>Name: {order.customer.name} ({order.customer.phone})</Typography>
                <Typography>Status: {order.status}</Typography>
                <ul>
                  {order.items.map(item =>
                    <li key={item.menuItem._id}>{item.menuItem.name} x {item.quantity}</li>
                  )}
                </ul>
                {order.status === "Pending" && (
                  <Button onClick={() => updateStatus(order, "Preparing")} variant="contained">Set Preparing</Button>
                )}
                {order.status === "Preparing" && (
                  <Button onClick={() => updateStatus(order, "Completed")} color="success" variant="contained">Set Completed</Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}