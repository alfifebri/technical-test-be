#  Technical Test — Product Management (Frontend)

A modern **Product Management** built with **Next.js 14 (App Router)**, **TypeScript**, and **Ant Design**.  
Implements **CRUD operations**, **search with debounce**, **pagination**, and **protected routes** using **Firebase Authentication** (optional).

Buka di browser:  
 http://localhost:3000  

- **Login Page:** `/login`  
- **Product Dashboard:** `/products` *(protected route)*

---

##  Features

###  Core Features
- Product list dengan **Ant Design Table**
- **Search (debounce 300ms)**
- **Pagination**
- **Create / Edit modal** dengan validasi form
- **Error & loading state** untuk API call
- **Protected route** dengan redirect otomatis ke login

###  Architecture
Frontend → Next.js API Routes → Backend API → SQLite Database  
Semua request frontend diarahkan lewat internal Next.js API routes (`/api/products`, `/api/product`).

---

##  Firebase Authentication (Bonus)
- Implementasi via React Context (`AuthContext.tsx`)
- Fungsi utama:
  - `getToken()` → ambil token Firebase buat header `Authorization`
  - `logout()` → hapus sesi & redirect ke `/login`
- Auto redirect ke `/products` setelah login sukses

---

##  Tech Stack
| Layer | Technology |
|--------|-------------|
| Frontend | Next.js 14 + TypeScript |
| UI Library | Ant Design |
| Authentication | Firebase Authentication |
| API Client | Axios |
| State | React Hooks |
| Backend | Node.js (Express) + SQLite |

---

##  Jalankan Backend (untuk API)
```bash
cd ../technical-test-be
npm install
npm run dev
# atau jika pakai Firebase Auth:
npm run dev:firebase
