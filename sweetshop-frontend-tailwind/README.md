# SweetShop Frontend (Tailwind)

React + Vite frontend using TailwindCSS. Integrates with backend at /api (proxy in dev).

## Setup
1. Install dependencies:
   ```
   npm install
   ```
2. Dev server:
   ```
   npm run dev
   ```
3. Environment:
   - To point to a backend on another host, set VITE_API_BASE in .env (e.g., VITE_API_BASE=http://localhost:8080/api)

## Notes
- JWT token is stored in localStorage as `token`. AuthContext saves a minimal `user` object in localStorage.
- Admin UI expects backend to enforce role checks. For demo, backend seeds admin/adminpass.
