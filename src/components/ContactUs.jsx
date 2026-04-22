import contactUs from "../assets/contactUs.webp";

export const ContactUs = () => {
  return (
    <section className="contact-section">
      <div className="contact-wrapper">
        {/* Left Side: Image Container */}
        <div className="contact-image-container">
          <img src={contactUs} alt="Interior decor" className="contact-img" />
        </div>

        {/* Right Side: The Overlapping Form Card */}
        <div className="contact-form-card">
          <h2 className="contact-title">Contact Us</h2>

          <div className="flex flex-col gap-8">
            <input
              type="text"
              placeholder="Enter your name"
              className="contact-input"
            />
            <input
              type="email"
              placeholder="Enter a valid email address"
              className="contact-input"
            />
            <textarea
              placeholder="Enter ur message"
              rows="1"
              className="contact-input resize-none"
            />
          </div>

          <button className="contact-submit-btn">Submit</button>
        </div>
      </div>
    </section>
  );
};
