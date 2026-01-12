export default function Dashboard() {
  const data = JSON.parse(localStorage.getItem("mahasiswa"));

  if (!data) {
    return <h2>Data belum tersedia. Silakan input data terlebih dahulu.</h2>;
  }

  return (
    <div className="page">
      <header className="navbar">Dashboard Mahasiswa</header>

      <main className="wrapper">
        <section className="profile-card">
          <img src="/foto.jpg" className="profile-img" />

          <div className="divider"></div>

          <div className="info">
            <div className="row">
              <span className="label">Nama</span>
              <span className="value">{data.nama}</span>
            </div>
            <div className="row">
              <span className="label">NPM</span>
              <span className="value">{data.npm}</span>
            </div>
            <div className="row">
              <span className="label">Kelas</span>
              <span className="value">{data.kelas}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
