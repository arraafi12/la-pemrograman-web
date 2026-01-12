import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function DetailMahasiswa() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`http://localhost/pweb/backend/read_by_id.php/${id}`)
      .then((res) => res.json())
      .then((result) => {
        if (result.status === "success") {
          setData(result.data);
        } else {
          setError(result.message || "Data tidak ditemukan");
          setData(null);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Gagal terhubung ke server");
        setLoading(false);
      });
  }, [id]);

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="animate-spin h-12 w-12 rounded-full border-b-4 border-blue-600"></div>
      </div>
    );
  }

  // ERROR
  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 gap-4">
        <p className="text-lg font-semibold text-slate-500">
          {error || "Data tidak ditemukan"}
        </p>
        <Link to="/tampilkan" className="text-blue-600 font-bold">
          ← Kembali
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-xl">

        {/* BACK */}
        <Link
          to="/tampilkan"
          className="inline-block mb-6 text-slate-500 hover:text-blue-600 font-semibold"
        >
          ← Kembali ke Tabel
        </Link>

        {/* CARD */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200">

          {/* HEADER */}
          <div className="bg-blue-600 text-white text-center py-6 rounded-t-2xl">
            <p className="tracking-widest text-sm font-bold">
              DETAIL MAHASISWA
            </p>
          </div>

          {/* ISI */}
          <div className="p-8 flex justify-center">
            <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">

              <DetailItem label="NAMA" value={data.nama} boldValue={false} />
              <DetailItem label="NPM" value={data.npm} />
              <DetailItem label="KELAS" value={data.kelas} withDivider={false} />

            </div>
          </div>

          {/* FOOTER */}
          <div className="border-t text-center py-4 text-sm text-slate-400">
            UNIVERSITAS GUNADARMA
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===============================
   KOMPONEN DETAIL ITEM
================================ */
function DetailItem({ label, value, boldValue = true, withDivider = true }) {
  return (
    <>
      <div
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: "10px",
          padding: "16px",
          backgroundColor: "#ffffff",
          marginBottom: "12px"
        }}
      >
        <p
          style={{
            fontSize: "12px",
            letterSpacing: "0.15em",
            color: "#64748b",
            fontWeight: "700",
            marginBottom: "6px"
          }}
        >
          {label}
        </p>

        <p
          style={{
            fontSize: label === "NAMA" ? "28px" : "18px",
            fontWeight: boldValue ? "700" : "400",
            color: "#334155"
          }}
        >
          {value}
        </p>
      </div>

      {withDivider && (
        <div className="border-t border-slate-200 my-6"></div>
      )}
    </>
  );
}
