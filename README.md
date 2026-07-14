# Eco Share API v2

Platform rental peralatan elektronik berbasis web yang menghubungkan pemilik (owner) dengan penyewa (renter) untuk menyewakan berbagai perangkat seperti kamera, laptop, drone, sound system, dan lighting.

## Tech Stack

| Komponen | Teknologi |
|----------|-----------|
| **Backend** | Node.js, Express.js, Sequelize ORM |
| **Frontend** | Vue 3 (Composition API), Vite, Tailwind CSS, Pinia |
| **Database** | MySQL |
| **Autentikasi** | JWT (jsonwebtoken), bcryptjs |
| **Charts** | Chart.js (vue-chartjs) |
| **AI / Recommendation** | Belum diimplementasikan |
| **HTTP Client** | Axios |
| **Testing** | Jest |

## Flow Aplikasi

### Penyewa (Renter)
1. **Landing Page** → Register sebagai Penyewa → Login
2. **Browse Barang** — Cari dan filter barang berdasarkan kategori, kondisi, harga
3. **Detail Barang & Booking** — Pilih tanggal sewa, lihat biaya real-time, ajukan rental
4. **Lacak Rental** — Pantau status rental (pending → active → completed / cancelled)

### Pemilik (Owner)
1. **Register** sebagai Pemilik → Login
2. **Dashboard** — Lihat statistik (total barang, rental pending/active) dalam bentuk grafik
3. **Kelola Barang** — Tambah, edit, atau hapus barang yang disewakan
4. **Kelola Rental Masuk** — Setujui (→ active), tolak (→ cancelled), atau selesaikan (→ completed)

### Siklus Status Rental

```
pending ──→ active ──→ completed
    │          │
    └──→ cancelled ←──┘
```

### Alur Data

```
User (Owner) → Tambah Barang → Tersimpan di Database
User (Renter) → Cari Barang → Pilih Tanggal → Ajukan Rental
Owner → Setujui Rental → Stok Berkurang → Status Active
Renter → Kembalikan Barang → Owner Selesaikan → Stok Kembali → Completed
```

## Project Structure

```
eco_share_apiv2/
├── backend/          # Express.js API server
│   ├── src/
│   │   ├── config/        # Database config
│   │   ├── controllers/   # Route handlers
│   │   ├── middleware/     # Auth & role guards
│   │   ├── models/        # Sequelize models (User, Item, Rental)
│   │   ├── routes/        # API routes (auth, items, rentals)
│   │   ├── services/      # Business logic
│   │   └── app.js         # Entry point
│   └── tests/
├── frontend/         # Vue 3 SPA
│   ├── src/
│   │   ├── api/           # Axios API calls
│   │   ├── components/    # Reusable components
│   │   ├── composables/   # Vue composables
│   │   ├── router/        # Vue Router (guards role-based)
│   │   ├── stores/        # Pinia stores (auth, notification, theme)
│   │   └── views/         # Pages (Landing, Auth, Owner, Renter)
│   └── vite.config.js
├── database/
│   └── eco_share.sql      # Schema + seed data
└── package.json
```

## API Endpoints

### Auth
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | /api/auth/register | Registrasi user baru |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Ambil profil |
| PUT | /api/auth/profile | Update profil |

### Items
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | /api/items | List semua barang (publik) |
| GET | /api/items/:id | Detail barang |
| POST | /api/items | Tambah barang (owner) |
| PUT | /api/items/:id | Update barang (owner) |
| DELETE | /api/items/:id | Hapus barang (owner) |

### Rentals
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | /api/rentals | Buat rental (renter) |
| GET | /api/rentals/my-rentals | List rental user |
| GET | /api/rentals/:id | Detail rental |
| PUT | /api/rentals/:id/status | Update status rental (owner) |
