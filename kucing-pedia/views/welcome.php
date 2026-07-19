<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
session_start();

if (!isset($_SESSION['role'])) {
    header("Location: ../login.php");
    exit;
}

$role = ucfirst($_SESSION['role']);
?>

<!DOCTYPE html>
<html>
<head>
    <title>Welcome - Kucing Pedia</title>
    <style>
        body {
            font-family: 'Segoe UI', sans-serif;
            background-color: #f0f0f0;
            text-align: center;
            padding-top: 80px;
        }

        .welcome-box {
            background: white;
            padding: 30px;
            margin: auto;
            width: 500px;
            box-shadow: 0px 0px 10px rgba(0,0,0,0.1);
            border-radius: 10px;
        }

        .welcome-box img {
            width: 100%;
            border-radius: 10px;
            margin-bottom: 20px;
        }

        h2 {
            margin-bottom: 15px;
            color: #333;
        }

        .dashboard-btn {
            display: inline-block;
            text-decoration: none;
            color: white;
            background: #28a745; /* WARNA SAMA seperti tombol Login */
            padding: 10px 25px;
            border-radius: 6px;
            font-weight: bold;
            transition: 0.3s;
        }

        .dashboard-btn:hover {
            background: #218838; /* hover style */
        }
    </style>
</head>
<body>

<div class="welcome-box">
    <img src="../assets/img/kucing-sambutan.jpg" alt="Kucing Pedia">

    <h2>Selamat datang di <strong>Kucing Pedia</strong> sebagai <strong><?= $role ?></strong></h2>

    <a href="../index.php?page=kucing" class="dashboard-btn">Masuk ke Dashboard</a>
</div>

</body>
</html>
