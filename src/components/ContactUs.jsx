import { useState } from "react";
import contactUs from "../assets/Home/contactUs.webp";

export const ContactUs = () => {
  const [status, setStatus] = useState({
    submitting: false,
    info: { error: false, msg: null },
  });

  const handleResponse = (status, msg) => {
    if (status === 200) {
      setStatus({
        submitting: false,
        info: { error: false, msg: msg },
      });
      setTimeout(() => {
        setStatus({ submitting: false, info: { error: false, msg: null } });
      }, 5000);
    } else {
      setStatus({
        submitting: false,
        info: { error: true, msg: msg },
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus((prevStatus) => ({ ...prevStatus, submitting: true }));

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/yasicahomedecor@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      if (response.ok) {
        handleResponse(200, "Message sent successfully! ✅");
        e.target.reset();
      } else {
        const res = await response.json();
        handleResponse(response.status, res.message);
      }
    } catch {
      handleResponse(500, "Oops! Something went wrong. ❌");
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-wrapper">
        {/* Image */}
        <div className="contact-image-container">
          <img
            src={contactUs}
            alt="Interior decor"
            width="2000"
            height="1333"
            loading="lazy"
            decoding="async"
            className="contact-img"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="contact-form-card">
          <h2 className="section-title ">Contact Us</h2>

          {/* FormSubmit Configuration */}
          <input type="hidden" name="_template" value="table" />
          <input
            type="text"
            name="_honey"
            tabIndex="-1"
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />

          <div className="flex flex-col gap-8">
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="contact-input"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter a valid email address"
              className="contact-input"
              required
            />

            <textarea
              name="message"
              placeholder="Enter your message"
              rows="2"
              className="contact-input resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={status.submitting}
            className="contact-submit-btn disabled:opacity-50"
          >
            {status.submitting ? "Sending..." : "Submit"}
          </button>

          {/* Feedback Messages */}
          {status.info.msg && (
            <p
              className={`mt-4 text-sm font-medium ${status.info.error ? "text-red-600" : "text-green-600"}`}
            >
              {status.info.msg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
