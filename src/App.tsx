import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { CartProvider } from './context/CartContext';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { PackagesPage } from './pages/PackagesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function App() {
  const [snowEnabled, setSnowEnabled] = useState(true);

  return (
    <CartProvider>
      <ScrollToTop />
      <SnowfallOverlay enabled={snowEnabled} />
      <div className="flex min-h-screen flex-col">
        <Navbar
          snowEnabled={snowEnabled}
          onToggleSnow={() => setSnowEnabled((v) => !v)}
        />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalogo" element={<CatalogPage />} />
            <Route path="/paquetes" element={<PackagesPage />} />
            <Route path="/envios-y-dudas" element={<InfoPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <CartDrawer />
        <FloatingActions />
      </div>
    </CartProvider>
  );
}

export default App;
