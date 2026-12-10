import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/common/Navbar.jsx";
import Footer from "./components/common/Footer.jsx";
import ProtectedRoute from "./components/common/ProtectedRoute.jsx";

import ClientHome from "./pages/ClientHome/ClientHome.jsx";
import PageLoader from "./components/common/PageLoader.jsx";
import "./App.css";

// Lazy-loaded pages

const LawyerSearch = lazy(() =>
  import("./pages/LawyerSearch/LawyerSearch.jsx")
);

const LawyerDetails = lazy(() =>
  import("./pages/LawyerDetails/LawyerDetails.jsx")
);

const RecentlyViewed = lazy(() =>
  import("./pages/RecentlyViewed/RecentlyViewed.jsx")
);

const SavedLawyers = lazy(() =>
  import("./pages/SavedLawyers/SavedLawyers.jsx")
);

const LegalGuides = lazy(() =>
  import("./pages/LegalGuides/LegalGuides.jsx")
);

const ClientDashboard = lazy(() =>
  import("./pages/ClientDashboard/ClientDashboard.jsx")
);

const About = lazy(() =>
  import("./pages/About/About.jsx")
);

const Login = lazy(() =>
  import("./pages/Login.jsx")
);

const NotFound = lazy(() =>
  import("./pages/NotFound/NotFound.jsx")
);

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <div className="app">
      {!isLoginPage && <Navbar />}

      <main>
          <Suspense fallback={<PageLoader />}>
  <Routes>

          {/* Public Routes */}

          <Route path="/" element={<ClientHome />} />

          <Route path="/search" element={<LawyerSearch />} />

          <Route
            path="/lawyer/:lawyerId"
            element={<LawyerDetails />}
          />

          <Route path="/guides" element={<LegalGuides />} />

          <Route path="/about" element={<About />} />

          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}

          <Route element={<ProtectedRoute />}>
            <Route
              path="/dashboard"
              element={<ClientDashboard />}
            />

            <Route
              path="/saved-lawyers"
              element={<SavedLawyers />}
            />

            <Route
              path="/recently-viewed"
              element={<RecentlyViewed />}
            />
          </Route>

          {/* Invalid URL */}

          <Route path="*" element={<NotFound />} />

        </Routes>
        </Suspense>
      </main>

      {!isLoginPage && <Footer />}
    </div>
  );
}

export default App;