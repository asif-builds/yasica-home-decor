import logo from "../assets/logo.svg";
import { FaGoogle, FaInstagram, FaFacebookF } from "react-icons/fa";
import { MdPhone, MdEmail, MdLocationOn } from "react-icons/md";
import { Link } from "react-router-dom";
import { links, products } from "../data/Data";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-main">
        {/* Brand Column */}
        <div className="footer-brand">
          <img
            src={logo}
            alt="Yasica Home Decor"
            width="240"
            height="80"
            loading="lazy"
            className="footer-logo"
          />
          <p className="footer-brand-desc">
            Yasica Home Decor brings elegance and comfort with premium
            furnishings. Based in Kolkata, we source the finest textiles from
            Surat, Mumbai, and Japan to offer luxurious curtains, bedsheets,
            blankets, and towels — crafted for quality and style.
          </p>
        </div>

        {/* Useful Links */}
        <div className="footer-col">
          <h3 className="footer-col-heading">Useful Links</h3>
          <ul className="footer-links-list">
            {links.map((link) => {
              const id = link.toLowerCase().replace(/\s+/g, "-");

              return (
                <li key={link}>
                  <a href={`/#${id}`} className="footer-link">
                    {link}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Products */}
        <div className="footer-col">
          <h3 className="footer-col-heading">Products</h3>
          <ul className="footer-links-list">
            {products.map((product) => (
              <li key={product}>
                <Link
                  to={`/product/${product.toLowerCase().replace(/\s+/g, "-")}`}
                  className="footer-link"
                >
                  {product}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div className="footer-col">
          <h3 className="footer-col-heading">Contact Details</h3>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <MdPhone className="footer-contact-icon" />
              <a
                href="https://wa.me/918910978324"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                8910 978 324
              </a>
            </li>

            <li className="footer-contact-item">
              <MdEmail className="footer-contact-icon" />
              <a
                href="mailto:yasicahomedecor@gmail.com"
                className="footer-link"
              >
                yasicahomedecor@gmail.com
              </a>
            </li>

            <li className="footer-contact-item">
              <MdLocationOn className="footer-contact-icon" />
              <a
                href="https://www.google.com/maps?q=6,+Italgacha+Rd,+Dum+Dum,+Kolkata"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                6, Italgacha Rd, Dum Dum, Kolkata
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Social Icons */}
      <div className="footer-socials">
        <a
          href="mailto:yasicahomedecor@gmail.com?subject=Inquiry&body=Hello, I’m interested in your services."
          className="footer-social-btn"
          aria-label="Email"
        >
          <FaGoogle />
        </a>

        <a
          href="https://instagram.com/yasicahomedecorofficial"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-btn"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>

        <a
          href="https://www.facebook.com/yasicahomedecorofficial/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-btn"
          aria-label="Facebook"
        >
          <FaFacebookF />
        </a>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>Copyright &copy; {currentYear} Yasica Home Decor.</p>
      </div>
    </footer>
  );
};
