import { Routes, Route, useLocation } from "react-router-dom";
import { Home } from "./pages/Home";
import { ProductPage } from "./pages/ProductPage";
import { BookingPage } from "./pages/BookingPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { Gallery } from "./pages/Gallery";

import { useEffect } from "react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);
  return null;
}

function App() {
  useEffect(() => {
    window.onbeforeunload = () => {
      window.scrollTo(0, 0);
    };
  }, []);

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <WhatsAppFloat />
    </>
  );
}

export default App;
