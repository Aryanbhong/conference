
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/layout/Header';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackToTop from './components/layout/BackToTop';
import RegistrationForm from './pages/RegistrationForm';
import Home from './pages/Home';
import BankDetails from './components/sections/BankDetails';
import UploadPaymentProof from './pages/UploadProof';

function AppLayout() {
  const location = useLocation();

  // Hide global layout elements on registration and payment proof pages
  const isStandalonePage =
    location.pathname === '/upload-payment-proof' ||
    location.pathname.startsWith('/register/');

  return (
    <>
      {/* Skip-to-content link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Header */}
      {!isStandalonePage && <Header />}

      {/* Navbar */}
      {!isStandalonePage && <Navbar />}

      {/* Main Dynamic View Area */}
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/bank-details" element={<BankDetails />} />

          <Route
            path="/upload-payment-proof"
            element={<UploadPaymentProof />}
          />

          <Route
            path="/register/:categoryId"
            element={<RegistrationForm />}
          />
        </Routes>
      </main>

      {/* Footer */}
      {!isStandalonePage && <Footer />}

      {/* Back To Top */}
      {!isStandalonePage && <BackToTop />}
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
