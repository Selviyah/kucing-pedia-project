<?php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (!isset($_SESSION['username'])) {
    header("Location: login.php");
    exit;
}

if ($_SESSION['role'] != 'admin') {
    header("Location: ../../galeri.php");
    exit;
}

$data = $data ?? [];

?>

<!DOCTYPE html>
<html>

<head>

    <title>Riwayat Kucing</title>

    <style>

        body {
            font-family: Arial;
            background: #e9f7ef;
            padding: 20px;
        }

        h2 {
            text-align: center;
            color: #2e7d32;
            margin-bottom: 30px;
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }

        .menu {
            display: flex;
            gap: 10px;
        }

        .aksi {
            display: flex;
            justify-content: center;
            gap: 10px;
        }

        .btn {
            padding: 8px 14px;
            text-decoration: none;
            border-radius: 5px;
            background: #28a745;
            color: white;
            font-size: 14px;
            display: inline-block;
        }

        .btn:hover {
            background: #218838;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            background: white;
        }

        th {
            background: #28a745;
            color: white;
            padding: 12px;
        }

        td {
            padding: 12px;
            text-align: center;
            border-bottom: 1px solid #ddd;
        }

    </style>

</head>

<body>

<div class="header">

    <a href="index.php?page=kucing&action=tambah" class="btn">
        + Tambah Kucing
    </a>

    <div class="menu">

        <a href="index.php?page=kucing" class="btn">
            Dashboard
        </a>

        <a href="http://localhost/kucing-pedia-project/kucing-pedia/galeri.php" class="btn">
            Galeri
        </a>

        <a href="/kucing-pedia-project/kucing-pedia/logout.php" class="btn">
            Logout
        </a>

    </div>

</div>

<h2>Riwayat Data Kucing</h2>

<table>

<tr>
    <th>Nama</th>
    <th>Ras</th>
    <th>Umur</th>
    <th>Harga</th>
    <th>Aksi</th>
</tr>

<?php if (!empty($data)): ?>

    <?php foreach ($data as $row): ?>

        <tr>

            <td><?= htmlspecialchars($row['nama']) ?></td>

            <td><?= htmlspecialchars($row['ras']) ?></td>

            <td><?= $row['umur'] ?></td>

            <td>Rp <?= number_format($row['harga'],0,',','.') ?></td>

            <td>

                <div class="aksi">

                    <a href="index.php?page=kucing&action=edit&id=<?= $row['id'] ?>" class="btn">
                        Edit
                    </a>

                    <a href="index.php?page=kucing&action=hapus&id=<?= $row['id'] ?>" class="btn"
                    onclick="return confirm('Yakin hapus data?')">
                        Hapus
                    </a>

                </div>

            </td>

        </tr>

    <?php endforeach; ?>

<?php else: ?>

<tr>

    <td colspan="5">
        Data kosong
    </td>

</tr>

<?php endif; ?>

</table>

</body>
</html>