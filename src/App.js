import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import AdminPanel from "./components/Admin/AdminPanel";
import UserPanel from "./components/User/UserPanel";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-panel" element={
          <ProtectedRoute role="Admin"><AdminPanel /></ProtectedRoute>
        } />
        <Route path="/user-panel" element={
          <ProtectedRoute role="User"><UserPanel /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;