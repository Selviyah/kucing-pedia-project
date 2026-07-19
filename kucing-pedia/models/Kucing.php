<?php
abstract class Kucing {
    protected $nama;
    protected $ras;
    protected $umur;

    public function __construct($nama, $ras, $umur) {
        $this->nama = $nama;
        $this->ras = $ras;
        $this->umur = $umur;
    }

    abstract public function deskripsi();
}
