# REST API Express - Mahasiswa

## Deskripsi
Aplikasi REST API sederhana menggunakan ExpressJS dan MySQL untuk mengelola data mahasiswa.

## Endpoint

### GET /mahasiswa
Menampilkan semua data mahasiswa dalam bentuk JSON

### POST /mahasiswa
Menambahkan data mahasiswa ke database

#### Contoh Body (JSON)
{
  "nama": "Miu",
  "nim": "123456"
}

## Cara Menjalankan

1. Install dependency
   npm install

2. Jalankan server
   node index.js

3. Akses di browser
   http://localhost:3000/mahasiswa

## Catatan
- Pastikan MySQL/XAMPP sudah dijalankan
- Database dan tabel sudah dibuat
