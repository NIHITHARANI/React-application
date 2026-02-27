import React from "react";
import { AuthProvider } from "./AuthContext";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./components/DashBoard";

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Login />
      <Dashboard />
    </AuthProvider>
  );
}

export default App;