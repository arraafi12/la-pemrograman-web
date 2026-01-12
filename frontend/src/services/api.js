const BASE_URL = "http://localhost/pweb/backend"; // sesuaikan foldermu

export async function getMahasiswa() {
  const res = await fetch(`${BASE_URL}/read.php`);
  const json = await res.json();
  return json.data;
}

export async function createMahasiswa(formData) {
  const res = await fetch(`${BASE_URL}/create.php`, {
    method: "POST",
    body: formData,
  });
  return await res.json();
}

export const getMahasiswaById = async (id) => {
  const res = await fetch(`http://localhost/your-api-folder/read_by_id.php/${id}`);
  return res.json();
};


export async function updateMahasiswa(id, data) {
  const res = await fetch(`${BASE_URL}/update.php/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nama: data.nama,
      npm: data.npm,
      kelas: data.kelas,
    })
  });

  return await res.json();
}

export async function deleteMahasiswa(id) {
  const res = await fetch(`${BASE_URL}/delete.php/${id}`, {
    method: "DELETE",
  });

  return await res.json();
}
