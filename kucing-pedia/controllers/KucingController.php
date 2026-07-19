<?php

require_once __DIR__ . '/../models/KucingModel.php';

class KucingController {

    public function index() {
        $model = new KucingModel();
        $data = $model->getAll();
        include __DIR__ . '/../views/kucing/index.php';
    }

    public function tambah() {
        include __DIR__ . '/../views/kucing/tambah.php';
    }

    public function simpan() {
        $model = new KucingModel();

        $nama  = $_POST['nama'];
        $ras   = $_POST['ras'];
        $umur  = $_POST['umur'];
        $harga = $_POST['harga'];

        $foto = "";

        if (!empty($_FILES['foto']['name'])) {
            $foto = time() . "_" . $_FILES['foto']['name'];
            move_uploaded_file($_FILES['foto']['tmp_name'], __DIR__ . '/../images/' . $foto);
        }

        $model->insert($nama, $ras, $umur, $harga, $foto);

        header("Location: index.php?page=kucing");
        exit;
    }

    public function edit($id) {
        $model = new KucingModel();
        $data = $model->getById($id);
        include __DIR__ . '/../views/kucing/edit.php';
    }

    public function update() {
        $model = new KucingModel();

        $id    = $_POST['id'];
        $nama  = $_POST['nama'];
        $ras   = $_POST['ras'];
        $umur  = $_POST['umur'];
        $harga = $_POST['harga'];

        $foto = null;

        if (!empty($_FILES['foto']['name'])) {
            $foto = time() . "_" . $_FILES['foto']['name'];
            move_uploaded_file($_FILES['foto']['tmp_name'], __DIR__ . '/../images/' . $foto);
        }

        $model->update($id, $nama, $ras, $umur, $harga, $foto);

        header("Location: index.php?page=kucing");
        exit;
    }

    public function hapus($id) {
        $model = new KucingModel();
        $model->delete($id);

        header("Location: index.php?page=kucing");
        exit;
    }

    public function beli($id) {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $model = new KucingModel();
        $model->beli($id);

        header("Location: index.php?page=kucing&action=riwayat");
        exit;
    }

    public function riwayat() {
        $model = new KucingModel();
        $data = $model->getRiwayat();
        include __DIR__ . '/../views/kucing/riwayat.php';
    }
}