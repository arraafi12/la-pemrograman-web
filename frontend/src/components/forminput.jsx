import { useState } from "react";
import { createMahasiswa } from "../services/api";
import { useNavigate } from "react-router-dom";


export default function forminput() {
  const [data, setData] = useState({ nama: "", npm: "", kelas: "" });
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const { nama, npm, kelas } = data;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nama.trim() || !npm.trim() || !kelas.trim()) {
      setErrorMsg("Nama, NPM, dan Kelas harus diisi!");
      return;
    }

    setErrorMsg("");

    const dataToSend = new FormData();
    dataToSend.append("nama", nama);
    dataToSend.append("npm", npm);
    dataToSend.append("kelas", kelas);

    try {
      const response = await createMahasiswa(dataToSend);

      if (response.status === "success") {
        localStorage.setItem(
          "mahasiswa",
          JSON.stringify({ nama, npm, kelas })
        );
        setShowSuccess(true);
        setData({ nama: "", npm: "", kelas: "" });
      }
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
      setErrorMsg("Gagal menyimpan data mahasiswa karena masalah sistem.");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
          <img
            src="/ug.png"
            alt="UG Logo"
            style={{
              width: "400px",
              maxWidth: "500px",
              borderRadius: "40px"
            }}
          />
        </div>

        {errorMsg && (
          <p style={{ color: "red", fontWeight: "bold", textAlign: "center" }}>
            {errorMsg}
          </p>
        )}

        <div>
          <b>NAMA</b>
          <input name="nama" value={nama} onChange={handleChange} />
        </div>

        <div>
          <b>NPM</b>
          <input name="npm" value={npm} onChange={handleChange} />
        </div>

        <div>
          <b>KELAS</b>
          <input name="kelas" value={kelas} onChange={handleChange} />
        </div>

        <button type="submit">
          <b>SIMPAN</b>
        </button>
      </form>

      {/* MODAL SUCCESS */}
      {showSuccess && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999
          }}
        >
          <div
            style={{
              background: "white",
              padding: "30px 40px",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
            }}
          >
            <div style={{ fontSize: "48px", color: "green", marginBottom: "10px" }}>
              ✓
            </div>

            <p style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px" }}>
              DATA TELAH DITAMBAHKAN
            </p>

            <button
              onClick={() => setShowSuccess(false)}
              style={{
                padding: "8px 24px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}
