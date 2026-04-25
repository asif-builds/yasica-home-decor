import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const BookingPage = () => {
  const [errors, setErrors] = useState({});
  const query = new URLSearchParams(useLocation().search);
  const rawCategory = query.get("category") || "general";

  // Format category nicely
  const category = rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1);

  const [sent, setSent] = useState(false);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Auto-hide success message
  useEffect(() => {
    if (sent) {
      const timer = setTimeout(() => setSent(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [sent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();

    let newErrors = {};

    if (name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const message = `Hello, I’m interested in ${category}. Please contact me.

Name: ${name}
Phone: ${phone}`;

    const whatsappUrl = `https://wa.me/918910978324?text=${encodeURIComponent(message)}`;

    form.reset();
    setSent(true);

    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      <Navbar />

      <section className="booking-section">
        <div className="booking-container">
          <h1 className="booking-title fade-up">
            Book {category} Consultation
          </h1>

          <p className="booking-subtitle fade-up fade-delay-1">
            Share your details and we’ll connect with you instantly on WhatsApp
          </p>

          <form
            onSubmit={handleSubmit}
            className="booking-form fade-up fade-delay-2"
          >
            <input
              name="name"
              placeholder="Your Name"
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}

            <input
              name="phone"
              placeholder="Phone Number"
              className={errors.phone ? "input-error" : ""}
            />
            {errors.phone && <p className="error-text">{errors.phone}</p>}

            <input name="email" placeholder="Email (optional)" />

            <button type="submit" className="booking-btn">
              Request Appointment
            </button>

            {sent && (
              <p className="booking-success">Redirecting to WhatsApp... ✅</p>
            )}
          </form>

          <a
            href="https://wa.me/918910978324"
            target="_blank"
            className="whatsapp-direct-btn"
          >
            Or chat directly on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
};
