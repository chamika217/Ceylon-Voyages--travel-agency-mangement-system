# 🌍 Ceylon Voyages - Travel Agency System

## 📁 Project Structure

```
travel-agency/
├── frontend/     ← Next.js Website + Admin Panel (Port 3000)
│   └── app/
│       ├── page.js              (Home)
│       ├── about/
│       ├── destinations/
│       ├── packages/
│       ├── contact/
│       └── admin/
│           ├── login/           ← Admin Login
│           └── dashboard/       ← Admin Dashboard
└── backend/      ← Express.js API Server (Port 5000)
```

## 🚀 How to Run (Only 2 Terminals!)

### Terminal 1 — Backend
```bash
cd backend
npm install
npm run dev
```
➡ http://localhost:5000

### Terminal 2 — Frontend + Admin
```bash
cd frontend
npm install
npm run dev
```
➡ Website:  http://localhost:3000
➡ Admin:    http://localhost:3000/admin/login

## 🔑 Admin Login
- Username: `admin`
- Password: `admin123`
