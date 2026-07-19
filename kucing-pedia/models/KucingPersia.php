<?php
require_once 'Kucing.php';

class KucingPersia extends Kucing {
    public function deskripsi() {
        return "{$this->nama} adalah kucing Persia yang berumur {$this->umur} bulan.";
    }
}
