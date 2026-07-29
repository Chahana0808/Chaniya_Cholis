import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import PublicAccessGate from "./components/PublicAccessGate.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LoadingSpinner from "./components/LoadingSpinner.jsx";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import ManageLogin from "./pages/manage/ManageLogin.jsx";
import ManageDashboard from "./pages/manage/ManageDashboard.jsx";
import { usePublicAccess } from "./context/PublicAccessContext.jsx";

export default function App() {
  const { hasAccess, loading } = usePublicAccess();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!hasAccess) {
    return <PublicAccessGate />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/manage" element={<ManageLogin />} />
          <Route
            path="/manage/dashboard"
            element={
              <ProtectedRoute>
                <ManageDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
