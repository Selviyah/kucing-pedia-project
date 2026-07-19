<?php
$kucing = $data ?? [];

$id    = $kucing['id'] ?? '';
$nama  = $kucing['nama'] ?? '';
$ras   = $kucing['ras'] ?? '';
$umur  = $kucing['umur'] ?? '';
$harga = $kucing['harga'] ?? '';
?>

<!DOCTYPE html>
<html>
<head>
    <title>Edit Kucing</title>
    <style>
        body {
            font-family: Arial;
            background: #f4f6f9;
        }
        .container {
            width: 400px;
            margin: 80px auto;
            background: white;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        h2 {
            text-align: center;
        }
        input {
            width: 100%;
            padding: 8px;
            margin: 8px 0;
            border-radius: 5px;
            border: 1px solid #ccc;
        }
        button {
            width: 100%;
            padding: 10px;
            background: #28a745;
            color: white;
            border: none;
            border-radius: 5px;
        }
        a {
            display: block;
            text-align: center;
            margin-top: 10px;
        }
    </style>
</head>
<body>

<div class="container">
    <h2>Edit Kucing</h2>

    <form method="POST" action="index.php?page=kucing&action=update">
        <input type="hidden" name="id" value="<?= $id ?>">

        <label>Nama</label>
        <input type="text" name="nama" value="<?= $nama ?>">

        <label>Ras</label>
        <input type="text" name="ras" value="<?= $ras ?>">

        <label>Umur</label>
        <input type="number" name="umur" value="<?= $umur ?>">

        <label>Harga</label>
        <input type="number" name="harga" value="<?= $harga ?>">

        <button type="submit">Update</button>
    </form>

    <a href="index.php?page=kucing">Kembali</a>
</div>

</body>
</html>