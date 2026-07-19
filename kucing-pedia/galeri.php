<?php

session_start();

require_once 'autoload.php';
require_once 'models/KucingAnggora.php';
require_once 'models/KucingPersia.php';
require_once 'models/Database.php';

if (!isset($_SESSION['username'])) {
    header("Location: login.php");
    exit;
}

$db = new Database();
$conn = $db->conn;

$result = $conn->query("SELECT * FROM kucing WHERE status='tersedia' ORDER BY ras ASC");

$kucing = [];

while ($row = $result->fetch_assoc()) {
    $kucing[] = $row;
}

$grouped = [];

foreach ($kucing as $k) {
    $grouped[$k['ras']][] = $k;
}

function buatObjekKucing($data)
{
    switch (strtolower($data['ras'])) {

        case 'anggora':
            return new KucingAnggora(
                $data['nama'],
                $data['ras'],
                $data['umur']
            );

        case 'persia':
            return new KucingPersia(
                $data['nama'],
                $data['ras'],
                $data['umur']
            );

        default:
            return new class(
                $data['nama'],
                $data['ras'],
                $data['umur']
            ) extends Kucing {

                public function deskripsi()
                {
                    return "{$this->nama} adalah kucing ras {$this->ras} berumur {$this->umur} bulan.";
                }
            };
    }
}

?>

<!DOCTYPE html>
<html>

<head>

    <title>Galeri Kucing</title>

    <style>

        body {
            font-family: Arial;
            background: #f4f6f9;
            padding: 20px;
        }

        .topbar {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
        }

        .menu a {
            margin-right: 10px;
            background: #28a745;
            color: white;
            padding: 8px 12px;
            border-radius: 5px;
            text-decoration: none;
            display: inline-block;
        }

        .gallery {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
        }

        .card {
            background: white;
            padding: 10px;
            border-radius: 10px;
            width: 180px;
            text-align: center;
            box-shadow: 0px 0px 8px rgba(0,0,0,0.1);
        }

        img {
            width: 100%;
            height: 140px;
            object-fit: cover;
            border-radius: 6px;
        }

        .beli-btn,
        .edit-btn,
        .hapus-btn {
            display: inline-block;
            margin-top: 8px;
            padding: 6px 12px;
            color: white;
            text-decoration: none;
            border-radius: 5px;
        }

        .beli-btn {
            background: #28a745;
        }

        .beli-btn:hover {
            background: #218838;
        }

        .edit-btn {
            background: #28a745;
        }

        .edit-btn:hover {
            background: #218838;
        }

        .hapus-btn {
            background: #28a745;
        }

        .hapus-btn:hover {
            background: #218838;
        }

    </style>

</head>

<body>

<div class="topbar">

    <div class="menu">

        <?php if ($_SESSION['role'] == 'admin'): ?>

            <a href="http://localhost/kucing-pedia-project/kucing-pedia/index.php?page=kucing">
                Dashboard
            </a>

        <?php else: ?>

            <a href="http://localhost/kucing-pedia-project/kucing-pedia/views/welcome.php">
                Dashboard
            </a>

        <?php endif; ?>

    </div>

    <div class="menu">

        <a href="http://localhost/kucing-pedia-project/kucing-pedia/logout.php">
            Logout
        </a>

    </div>

</div>

<?php foreach ($grouped as $ras => $list): ?>

    <h2><?= $ras ?></h2>

    <div class="gallery">

        <?php foreach ($list as $k): ?>

            <?php $obj = buatObjekKucing($k); ?>

            <div class="card">

                <?php
                $img = !empty($k['foto'])
                    ? $k['foto']
                    : (!empty($k['gambar']) ? $k['gambar'] : '');
                ?>

                <?php if ($img): ?>

                    <img src="images/<?= $img ?>">

                <?php else: ?>

                    <img src="https://via.placeholder.com/150">

                <?php endif; ?>

                <p>
                    <b><?= $k['nama'] ?></b>
                </p>

                <p>
                    Rp <?= number_format($k['harga'], 2, ',', '.') ?>
                </p>

                <p>
                    <?= $obj->deskripsi() ?>
                </p>

                <?php if ($_SESSION['role'] == 'user'): ?>

                    <a href="http://localhost/kucing-pedia-project/kucing-pedia/views/kucing/beli.php?id=<?= $k['id'] ?>" class="beli-btn">
                        Beli
                    </a>

                <?php endif; ?>

                <?php if ($_SESSION['role'] == 'admin'): ?>

                    <a href="index.php?page=edit&id=<?= $k['id'] ?>" class="edit-btn">
                        Edit
                    </a>

                    <a href="index.php?page=hapus&id=<?= $k['id'] ?>"
                       class="hapus-btn"
                       onclick="return confirm('Yakin ingin menghapus data ini?')">
                        Hapus
                    </a>

                <?php endif; ?>

            </div>

        <?php endforeach; ?>

    </div>

<?php endforeach; ?>

</body>
</html>