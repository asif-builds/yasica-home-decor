import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";
import { HiMenu, HiX } from "react-icons/hi";
import { links } from "../data/navbar.js";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const handleScroll = (id) => {
    setIsOpen(false);

    if (window.location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className={`navbar ${isOpen ? "nav-open" : ""}`}>
      <div className="nav-container">
        {/* LOGO */}
        <Link to="/" aria-label="Yasica Home Decor home">
          <img
            src={logo}
            alt="Yasica Home Decor"
            width="200"
            height="50"
            className="logo"
          />
        </Link>

        {/* HAMBURGER */}
        <button
          type="button"
          className="nav-toggle"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>

        {/* DESKTOP NAV */}
        <ul className="nav-list">
          {links.map((link) => {
            const id = link.toLowerCase().replace(/\s+/g, "-");

            return (
              <li key={link}>
                <button
                  type="button"
                  className="nav-link"
                  onClick={() => {
                    if (link === "Gallery") {
                      navigate("/gallery");
                    } else {
                      handleScroll(id);
                    }
                  }}
                >
                  {link}
                </button>
              </li>
            );
          })}
        </ul>

        {/* MOBILE MENU */}
        <div id="primary-navigation" className="nav-menu">
          <ul className="mobile-nav-list">
            {links.map((link) => {
              const id = link.toLowerCase().replace(/\s+/g, "-");

              return (
                <li key={link}>
                  <button
                    type="button"
                    className="mobile-nav-link"
                    onClick={() => {
                      if (link === "Gallery") {
                        navigate("/gallery");
                        setIsOpen(false);
                      } else {
                        handleScroll(id);
                      }
                    }}
                  >
                    {link}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
};
