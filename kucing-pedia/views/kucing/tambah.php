<!DOCTYPE html>
<html>
<head>
    <title>Tambah Kucing</title>

    <style>
        body {
            font-family: Arial;
            background: #e9f7ef;
            padding: 20px;
        }

        .container {
            width: 400px;
            margin: 60px auto;
            background: white;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        h2 {
            text-align: center;
            color: #2e7d32;
        }

        label {
            display: block;
            margin-top: 10px;
            font-weight: bold;
        }

        input {
            width: 100%;
            padding: 10px;
            margin-top: 5px;
            border-radius: 5px;
            border: 1px solid #ccc;
        }

        input[type="file"] {
            padding: 5px;
        }

        .btn {
            width: 100%;
            margin-top: 15px;
            padding: 10px;
            background: #28a745;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        .btn:hover {
            background: #218838;
        }

        .back {
            display: block;
            text-align: center;
            margin-top: 10px;
            text-decoration: none;
            color: #2e7d32;
        }
    </style>
</head>

<body>

<div class="container">
    <h2>Tambah Kucing</h2>

    <form action="index.php?page=kucing&action=simpan" method="POST" enctype="multipart/form-data">

        <label>Nama</label>
        <input type="text" name="nama" required>

        <label>Ras</label>
        <input type="text" name="ras" required>

        <label>Umur (bulan)</label>
        <input type="number" name="umur" required>

        <label>Harga</label>
        <input type="number" name="harga" required>

        <label>Foto Kucing</label>
        <input type="file" name="foto">

        <button type="submit" class="btn">Simpan</button>

    </form>

    <a href="index.php?page=kucing" class="back">← Kembali ke Dashboard</a>
</div>

</body>
</html>