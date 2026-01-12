import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Input from "./pages/Input";
import Tampilkan from "./pages/Tampilkan";
import DetailMahasiswa from "./pages/DetailMahasiswa"; // ✅ WAJIB
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Input />} />
          <Route path="/tampilkan" element={<Tampilkan />} />
          <Route path="/mahasiswa/:id" element={<DetailMahasiswa />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
