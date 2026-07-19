<?php

class User {

    private $db;

    public function __construct() {

        $this->db = new Database();

    }

    public function register($username, $password) {

        $password = md5($password);

        $sql = "INSERT INTO users (username, password, role)
                VALUES ('$username', '$password', 'user')";

        $this->db->conn->query($sql);

    }

    public function getByUsername($username) {

        $sql = "SELECT * FROM users WHERE username='$username'";

        $result = $this->db->conn->query($sql);

        return $result->fetch_assoc();

    }

    public function cekLogin($username, $password) {

        $password = md5($password);

        $sql = "SELECT * FROM users
                WHERE username='$username'
                AND password='$password'";

        $result = $this->db->conn->query($sql);

        return $result->fetch_assoc();

    }

}