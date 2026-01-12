<?php
header('Content-Type: application/json');

// Mengizinkan permintaan dari React
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Menangani OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require('connection.php');

$response = array();

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    // Mengambil ID dari parameter URL
    $url = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $parts = explode('/', $url);
    $id = end($parts);

    if (is_numeric($id)) {
        $put_data = json_decode(file_get_contents("php://input"), true);

        $npm   = isset($put_data['npm']) ? $put_data['npm'] : '';
        $nama  = isset($put_data['nama']) ? $put_data['nama'] : '';
        $kelas = isset($put_data['kelas']) ? $put_data['kelas'] : '';

        $sql = "UPDATE mhs_arraafi SET npm='$npm', nama='$nama', kelas='$kelas' WHERE id='$id'";

        if (mysqli_query($koneksi, $sql)) {
            $response['status'] = 'success';
            $response['message'] = 'Data dengan ID ' . $id . ' berhasil diperbarui.';
        } else {
            $response['status'] = 'error';
            $response['message'] = 'Error: ' . $sql . '<br>' . mysqli_error($koneksi);
        }

    } else {
        $response['status'] = 'error';
        $response['message'] = 'ID tidak valid.';
    }

} else {
    $response['status'] = 'error';
    $response['message'] = 'Metode HTTP tidak valid.';
}

mysqli_close($koneksi);

echo json_encode($response);
?>