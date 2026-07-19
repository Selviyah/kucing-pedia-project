<?php
require_once 'autoload.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $auth = new AuthController();
    $auth->register($_POST['username'], $_POST['password']);
}
include 'views/auth/register.php';
