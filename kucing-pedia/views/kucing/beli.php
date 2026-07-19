<?php

session_start();

require_once '../../autoload.php';
require_once '../../models/Database.php';

if (!isset($_SESSION['username'])) {
    header("Location: ../../login.php");
    exit;
}

if (!isset($_GET['id'])) {
    header("Location: ../../galeri.php");
    exit;
}

$id = $_GET['id'];

$db = new Database();
$conn = $db->conn;

$result = $conn->query("SELECT * FROM kucing WHERE id='$id'");
$kucing = $result->fetch_assoc();

if (!$kucing) {
    header("Location: ../../galeri.php");
    exit;
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $conn->query("UPDATE kucing SET status='terjual' WHERE id='$id'");

    echo "<script>
    alert('Pembelian berhasil');
    window.location='../../galeri.php';
    </script>";

    exit;
}

?>

<!DOCTYPE html>
<html>

<head>

<title>Form Pembelian</title>

<style>

body {
    font-family: Arial;
    background: #f8f9fa;
    padding: 40px;
}

.form-box {
    background: white;
    padding: 25px;
    border-radius: 10px;
    max-width: 500px;
    margin: auto;
    box-shadow: 0px 0px 10px rgba(0,0,0,0.1);
}

input,
textarea {
    width: 100%;
    padding: 10px;
    margin-top: 8px;
    margin-bottom: 15px;
}

button {
    background: #28a745;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
}

</style>

</head>

<body>

<div class="form-box">

<h2>Form Pembelian Kucing</h2>

<p><b>Nama:</b> <?= $kucing['nama'] ?></p>
<p><b>Ras:</b> <?= $kucing['ras'] ?></p>
<p><b>Umur:</b> <?= $kucing['umur'] ?> bulan</p>
<p><b>Harga:</b> Rp <?= number_format($kucing['harga'],0,',','.') ?></p>

<form method="POST">

<input type="text" name="nama" placeholder="Nama Pembeli" required>

<textarea name="alamat" placeholder="Alamat" required></textarea>

<input type="text" name="hp" placeholder="No HP" required>

<button type="submit">
    Konfirmasi Beli
</button>

</form>

</div>

</body>
</html>