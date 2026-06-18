import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const NotFoundPage = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-brand-cream flex items-center justify-center px-6 py-32 text-center">
        <div className="max-w-xl">
          <p className="text-brand-coffee font-semibold tracking-widest uppercase">
            404
          </p>
          <h1
            className="mt-4 text-4xl md:text-6xl font-semibold text-brand-dark"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Page not found
          </h1>
          <p className="mt-6 text-lg text-brand-tan leading-relaxed">
            The page you are looking for does not exist or may have moved.
          </p>
          <Link to="/" className="primary-btn mt-8">
            Return Home
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
};
