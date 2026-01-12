import { useEffect, useState } from "react";
import { getMahasiswa, deleteMahasiswa, updateMahasiswa } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Tabel() {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ nama: "", npm: "", kelas: "" });
  const navigate = useNavigate();

  useEffect(() => {
    getMahasiswa().then(setData);
  }, []);

  const handleDelete = async (id) => {
    const res = await deleteMahasiswa(id);
    res.status === "success"
      ? setData(data.filter((i) => i.id !== id))
      : alert("Gagal menghapus data.");
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({ nama: item.nama, npm: item.npm, kelas: item.kelas });
  };

  const handleSave = async (id) => {
    const res = await updateMahasiswa(id, form);
    if (res.status === "success") {
      setData(data.map((i) => (i.id === id ? { ...i, ...form } : i)));
      setEditId(null);
    } else alert("Gagal update data.");
  };

  const InputCell = (field) => (
    <input
      value={form[field]}
      onClick={(e) => e.stopPropagation()} 
      onChange={(e) =>
        setForm({ ...form, [field]: e.target.value })
      }
      className="border rounded px-2 py-1 w-full"
    />
  );

  return (
    <div className="p-6">
      <h2 className="text-center font-bold mb-4">
        DATA MAHASISWA UNIVERSITAS GUNADARMA
      </h2>

      <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            {["NAMA", "NPM", "KELAS", "AKSI"].map((h) => (
              <th key={h} className="border px-4 py-2 text-center">
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((item) => {
            const editing = editId === item.id;

            return (
              <tr
                key={item.id}
                onClick={() => {
                  if (!editing) navigate(`/mahasiswa/${item.id}`);
                }}
                className={`
                  transition-all duration-200
                  ${editing
                    ? "bg-gray-50 cursor-default"
                    : "cursor-pointer hover:bg-blue-50"}
                `}
              >
                {/* ===== NAMA ===== */}
                <td className="border px-4 py-2">
                  {editing ? InputCell("nama") : item.nama}
                </td>

                {/* ===== NPM ===== */}
                <td className="border px-4 py-2">
                  {editing ? InputCell("npm") : item.npm}
                </td>

                {/* ===== KELAS ===== */}
                <td className="border px-4 py-2">
                  {editing ? InputCell("kelas") : item.kelas}
                </td>

                {/* ===== AKSI ===== */}
                <td className="border px-4 py-2 text-center">
                  {editing ? (
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSave(item.id);
                        }}
                        className="bg-green-500 text-white px-3 py-1 rounded"
                      >
                        Simpan
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditId(null);
                        }}
                        className="bg-gray-500 text-white px-3 py-1 rounded"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-center space-x-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(item);
                        }}
                        className="px-4 py-2 rounded text-white bg-blue-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item.id);
                        }}
                        className="px-4 py-2 rounded text-white bg-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
