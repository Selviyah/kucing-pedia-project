<?php
require_once 'Kucing.php';

class KucingAnggora extends Kucing {
    public function deskripsi() {
        return "{$this->nama} adalah kucing Anggora yang berumur {$this->umur} bulan.";
    }
}
