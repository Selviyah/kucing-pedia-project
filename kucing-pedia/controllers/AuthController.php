<?php

class AuthController {

    public function register($username, $password) {

        $user = new User();
        $user->register($username, $password);

        echo "<script>alert('Registrasi berhasil!'); window.location='login.php';</script>";
    }

    public function login($username, $password) {

        $user = new User();
        $data = $user->getByUsername($username);

        if (!$data) {
            echo "<script>alert('Username tidak ditemukan!'); window.location='login.php';</script>";
            return;
        }

        session_start();

        $_SESSION['username'] = $data['username'];
        $_SESSION['role'] = $data['role'];

        if ($data['role'] == 'admin') {

            if ($password === '123') {

                header("Location: views/welcome.php");
                exit;

            } else {

                echo "<script>alert('Password admin salah!'); window.location='login.php';</script>";

            }

        } else {

            header("Location: views/welcome.php");
            exit;

        }
    }
}