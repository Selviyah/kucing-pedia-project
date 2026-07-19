<?php
session_start();

require_once __DIR__ . '/controllers/KucingController.php';

$page = $_GET['page'] ?? 'kucing';
$action = $_GET['action'] ?? 'index';

if ($page == 'kucing') {
    $controller = new KucingController();

    switch ($action) {
        case 'index':
            $controller->index();
            break;
        case 'tambah':
            $controller->tambah();
            break;
        case 'simpan':
            $controller->simpan();
            break;
        case 'edit':
            $controller->edit($_GET['id']);
            break;
        case 'update':
            $controller->update();
            break;
        case 'hapus':
            $controller->hapus($_GET['id']);
            break;
        case 'beli':
            $controller->beli($_GET['id']);
            break;
        case 'riwayat':
            $controller->riwayat();
            break;
    }
}