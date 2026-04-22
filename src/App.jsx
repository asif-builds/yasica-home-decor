import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { ProductPage } from "./pages/ProductPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Dynamic product page */}
      <Route path="/product/:slug" element={<ProductPage />} />
    </Routes>
  );
}

export default App;
