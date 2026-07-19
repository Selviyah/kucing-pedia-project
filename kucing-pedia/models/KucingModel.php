<?php
require_once 'Database.php';

class KucingModel {
    private $conn;

    public function __construct() {
        $db = new Database();
        $this->conn = $db->conn;
    }

    public function getAll() {
        $result = $this->conn->query("SELECT * FROM kucing WHERE status='tersedia' ORDER BY ras ASC");

        if (!$result) {
            die("Query Error: " . $this->conn->error);
        }

        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function getById($id) {
        $id = (int)$id;
        $result = $this->conn->query("SELECT * FROM kucing WHERE id=$id");

        if (!$result) {
            die("Query Error: " . $this->conn->error);
        }

        return $result->fetch_assoc();
    }

    public function insert($nama, $ras, $umur, $harga, $foto) {
        $stmt = $this->conn->prepare("INSERT INTO kucing (nama, ras, umur, harga, foto, status) VALUES (?, ?, ?, ?, ?, 'tersedia')");
        $stmt->bind_param("ssids", $nama, $ras, $umur, $harga, $foto);
        $stmt->execute();
    }

    public function update($id, $nama, $ras, $umur, $harga, $foto) {
        if ($foto) {
            $stmt = $this->conn->prepare("UPDATE kucing SET nama=?, ras=?, umur=?, harga=?, foto=? WHERE id=?");
            $stmt->bind_param("ssidsi", $nama, $ras, $umur, $harga, $foto, $id);
        } else {
            $stmt = $this->conn->prepare("UPDATE kucing SET nama=?, ras=?, umur=?, harga=? WHERE id=?");
            $stmt->bind_param("ssidi", $nama, $ras, $umur, $harga, $id);
        }
        $stmt->execute();
    }

    public function delete($id) {
        $id = (int)$id;
        $this->conn->query("DELETE FROM kucing WHERE id=$id");
    }

    public function beli($id) {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $id = (int)$id;
        $user = $_SESSION['username'];

        $this->conn->query("
            INSERT INTO riwayat (nama, ras, umur, harga, pembeli)
            SELECT nama, ras, umur, harga, '$user'
            FROM kucing WHERE id=$id
        ");

        $this->conn->query("
            UPDATE kucing SET status='terjual' WHERE id=$id
        ");
    }

    public function getRiwayat() {
        $result = $this->conn->query("SELECT * FROM riwayat ORDER BY id DESC");

        if (!$result) {
            die("Query Error: " . $this->conn->error);
        }

        return $result->fetch_all(MYSQLI_ASSOC);
    }
}