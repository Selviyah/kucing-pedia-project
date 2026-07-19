<!DOCTYPE html>
<html>
<head>
    <title>Edit Riwayat</title>
    <style>
        body {
            font-family: Arial;
            padding: 20px;
            background: #f4f4f4;
        }

        form {
            background: white;
            padding: 20px;
            width: 400px;
            margin: auto;
            border-radius: 10px;
        }

        input {
            width: 100%;
            padding: 8px;
            margin-bottom: 10px;
        }

        button {
            padding: 10px;
            background: #28a745;
            color: white;
            border: none;
            width: 100%;
        }
    </style>
</head>
<body>

<h2 style="text-align:center;">Edit Riwayat Pembelian</h2>

<form method="POST">
    <label>Nama Pembeli</label>
    <input type="text" name="nama_pembeli" value="<?= $data['nama_pembeli'] ?>">

    <label>Alamat</label>
    <input type="text" name="alamat" value="<?= $data['alamat'] ?>">

    <label>No HP</label>
    <input type="text" name="no_hp" value="<?= $data['no_hp'] ?>">

    <button type="submit">Simpan</button>
</form>

<br>
<div style="text-align:center;">
    <a href="index.php?page=kucing&action=riwayat">Kembali</a>
</div>

</body>
</html>