import React, { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, AppBar, Toolbar, Typography, Button } from "@mui/material";
import { BrowserRouter, Routes, Route, useParams, Navigate } from "react-router-dom";
import TableOrderPage from "./pages/TableOrderPage";
import AdminDashboard from "./pages/AdminDashboard";
import KitchenDashboard from "./pages/KitchenDashboard";
import LoginPage from "./pages/LoginPage";
function TableOrderWrapper() {
  const { tableId } = useParams();
  return <TableOrderPage tableId={tableId} />;
}
function RequireAuth({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/admin/login" />;
}
export default function App() {
  const [themeMode, setThemeMode] = useState("light");
  const [auth, setAuth] = useState(!!localStorage.getItem("token"));
  const theme = createTheme({ palette: { mode: themeMode } });
  const handleLogout = () => { localStorage.removeItem("token"); setAuth(false); };
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppBar>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>Restaurant</Typography>
            <Button color="inherit" onClick={() => setThemeMode(m => m === "light" ? "dark" : "light")}>
              {themeMode === "light" ? "Dark" : "Light"}
            </Button>
            {auth && <Button color="inherit" onClick={handleLogout}>Logout</Button>}
          </Toolbar>
        </AppBar>
        <Toolbar />
        <Routes>
          <Route path="/table/:tableId" element={<TableOrderWrapper />} />
          <Route path="/admin/login" element={<LoginPage onLogin={() => setAuth(true)} />} />
          <Route path="/admin" element={<RequireAuth><AdminDashboard /></RequireAuth>} />
          <Route path="/kitchen" element={<RequireAuth><KitchenDashboard /></RequireAuth>} />
          <Route path="*" element={<Navigate to="/table/1" />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}