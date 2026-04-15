import React, { useState } from "react";
import API from "../api";
import { Box, TextField, Typography, Button } from "@mui/material";
export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      onLogin();
    } catch {
      setErr("Invalid");
    }
  };
  return (
    <Box sx={{ mt: "10vh", mx: "auto", width: 350, p: 4, bgcolor: "background.paper", borderRadius: 2 }}>
      <Typography variant="h5" mb={2}>Admin Login</Typography>
      <form onSubmit={handleLogin}>
        <TextField fullWidth label="Username" value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} margin="normal" />
        <TextField fullWidth type="password" label="Password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} margin="normal" />
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Login</Button>
        {err && <Typography color="error">{err}</Typography>}
      </form>
    </Box>
  );
}