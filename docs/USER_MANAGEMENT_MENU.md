# Penempatan Fitur User Management (sesuai API SPEC)

Ringkasan di menu mana setiap fitur berada dan cara menggunakannya.

---

## 1. **Roles** (User Management → Roles)

| Fitur | Lokasi | Cara pakai |
|--------|--------|------------|
| **Assign permission to role** | Roles → tombol ikon **Key** (Kelola permission) per baris role | Klik ikon kunci pada role → dialog "Permission untuk role" → pilih permission → **Tetapkan**. |
| **Revoke permission from role** | Dialog yang sama | Di tabel permission role, klik ikon **hapus** (trash) pada permission yang ingin dicabut. |
| **List permissions of a role** | Dialog "Permission untuk role" | Buka via ikon Key → daftar permission role tampil di tabel. |

**API:**  
- `GET /api/permissions/roles/{roleId}` — list permission role  
- `POST /api/permissions/roles/{roleId}/permissions/{permissionId}` — assign  
- `DELETE /api/permissions/roles/{roleId}/permissions/{permissionId}` — revoke  

---

## 2. **User Roles** (User Management → User Roles)

| Fitur | Lokasi | Cara pakai |
|--------|--------|------------|
| **Assign role** (ke user) | User Roles → pilih user → **Tetapkan Role** | Pilih user di dropdown → klik **Tetapkan Role** → pilih role → Simpan. |
| **Revoke role from user** | User Roles → tabel role user | Setelah pilih user, di tabel role klik ikon **hapus** (trash) pada role yang ingin dicabut. |
| **List roles of user** | User Roles → setelah pilih user | Daftar role user tampil di tabel di bawah dropdown. |

**API:**  
- `GET /api/users/{userId}/roles` — list role user  
- `POST /api/users/{userId}/roles` (body: `role_id`) — assign role  
- `DELETE /api/users/{userId}/roles/{roleId}` — revoke role  

---

## 3. **Organizations** (User Management → Organizations)

| Fitur | Lokasi | Cara pakai |
|--------|--------|------------|
| **List members** | Organizations → ikon **Users** per baris organisasi | Klik ikon orang/anggota pada baris organisasi → dialog menampilkan daftar anggota. |
| **Add member** | Dialog anggota organisasi | Di dialog, pilih **User** dan **Role** lalu klik **Tambah**. |
| **Remove member** | Dialog anggota organisasi | Di tabel anggota, klik ikon **hapus** (trash) pada baris anggota yang ingin dihapus. |

**API:**  
- `GET /api/organizations/{id}/users` — list members  
- `POST /api/organizations/{id}/users` (body: `user_id`, `role_id`) — add member  
- `DELETE /api/organizations/{id}/users/{userId}` — remove member  

---

## Peta menu (rekomendasi)

```
User Management (submenu)
├── Users          → CRUD user
├── Roles          → CRUD role + Kelola permission (Assign/Revoke permission to role)
├── Permissions    → Daftar permission (read-only)
├── User Roles     → Assign role / Revoke role from user (per user)
└── Organizations  → CRUD organisasi + List/Add/Remove member (dialog anggota)
```

Semua aksi di atas memakai **toast** (sonner) untuk sukses dan error.
