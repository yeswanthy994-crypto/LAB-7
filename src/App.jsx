import React, { Suspense, lazy, memo } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { ProductOverview, ProductReviews } from "./pages/ProductReviews";

// Lazy-loaded pages (code splitting)
const Home = lazy(() => import("./pages/Home"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const NotFound = lazy(() => import("./pages/NotFound"));

const Loading = () => (
  <div style={{ textAlign: "center", padding: "80px", color: "#38bdf8", fontSize: "1.2rem" }}>
    ⏳ Loading...
  </div>
);

// Rendering boundary — Layout never re-renders when page content changes
const Layout = memo(({ children }) => (
  <div style={{ minHeight: "100vh", background: "#0f172a", color: "#f1f5f9" }}>
    <Navbar />
    <main>{children}</main>
  </div>
));

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<Loading />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/products" element={<Products />} />

              {/* Dynamic + Nested Routes */}
              <Route path="/products/:id" element={<ProductDetail />}>
                <Route index element={<ProductOverview />} />
                <Route path="reviews" element={<ProductReviews />} />
              </Route>

              {/* Protected Route */}
              <Route path="/contact" element={
                <ProtectedRoute>
                  <Contact />
                </ProtectedRoute>
              } />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
