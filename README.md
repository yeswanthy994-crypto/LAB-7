# SPA Routing & Form Engineering in React

A complete React Single Page Application demonstrating routing, protected routes, dynamic/nested routes, controlled forms with validation, and rendering boundaries.

## 🚀 Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── context/
│   └── AuthContext.js          # Global auth state (login/logout)
├── components/
│   ├── Navbar.js               # memo() rendering boundary
│   └── ProtectedRoute.js       # Route guard component
├── pages/
│   ├── Home.js                 # Public landing page
│   ├── Products.js             # Product listing (/products)
│   ├── ProductDetail.js        # Dynamic route (/products/:id)
│   ├── ProductReviews.js       # Nested routes (Overview + Reviews)
│   ├── Contact.js              # Protected + validated form
│   ├── Login.js                # Simulated login page
│   └── NotFound.js             # 404 catch-all
└── App.js                      # Route definitions
```

---

## ✅ Features Covered

### 1. SPA Routing (react-router-dom v6)
- `<BrowserRouter>` wraps the entire app
- `<Routes>` + `<Route>` for declarative routing
- `<Link>` / `<NavLink>` for navigation without page reload
- `<Suspense>` + `lazy()` for code-split page loading

### 2. Dynamic Routes
- `/products/:id` — uses `useParams()` to fetch product by ID

### 3. Nested Routes
- `/products/:id` → parent layout with `<Outlet />`
- `/products/:id` → **ProductOverview** (index route)
- `/products/:id/reviews` → **ProductReviews** (child route)
- `useOutletContext()` passes product data to children

### 4. Protected Routes
- `<ProtectedRoute>` wraps Contact page
- Unauthenticated users redirected to `/login` via `<Navigate>`
- Login state managed in `AuthContext`

### 5. Controlled Form with Validation Pipeline
- All inputs managed with `useState`
- `validate()` function runs on blur (touched fields) and submit
- Error surface banner shows total error count
- Individual field error messages shown below inputs
- Success screen shown on valid submission

### 6. Rendering Boundaries (React.memo)
- `Navbar` — memoized, won't re-render on route changes
- `Home`, `Products`, `Contact`, `FormField` — all memoized
- `Layout` — memoized shell, isolates Navbar from page re-renders
- `useCallback` used in Contact form handlers

---

## 🔐 Simulated Auth Flow

1. Click **Login** in the navbar
2. You'll be redirected to Contact (protected page)
3. Click **Logout** to return to unauthenticated state
4. Try visiting `/contact` directly while logged out → redirected to `/login`
