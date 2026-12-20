# Rancangan Pekan 13

```text
React -- JWT + judul dan deskripsi --> [Batas 1] --> NestJS
NestJS -- HTTPS + AI_API_KEY -------> [Batas 2] --> Groq
Groq -- teks model dalam JSON -----> [Batas 2] --> NestJS
NestJS -- {priority, reason} -------> [Batas 1] --> React (draf)

Pengguna meninjau draf -> Tambah/Simpan -> NestJS -> PostgreSQL
```

Batas 1 memisahkan browser dari backend. JwtAuthGuard memeriksa JWT dan ValidationPipe memvalidasi DTO sebelum POST /api/ai/suggest-priority dikirim ke Groq. Batas 2 memisahkan backend dari provider eksternal. Backend membaca AI_API_KEY dari backend/.env yang diabaikan Git, dan hanya mengirim key pada request HTTPS ke Groq. JWT pengguna tidak diteruskan.

Nama Skill dan deskripsi opsional diubah menjadi prioritas low, medium, atau high dan satu alasan dari daftar kalimat backend. Respons rusak menghasilkan prioritas medium dan alasan umum. Endpoint AI tidak mengakses database. Penyimpanan hanya melalui alur CRUD ketika pengguna menekan Tambah atau Simpan.
