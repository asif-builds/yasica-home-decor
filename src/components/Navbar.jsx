import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";
import { HiMenu, HiX } from "react-icons/hi";
import { links } from "../data/Data";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleScroll = (id) => {
    setIsOpen(false);

    // if NOT on home → go home first
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className={`navbar ${isOpen ? "nav-open" : ""}`}>
      <div className="nav-container">
        {/* ✅ LOGO → HOME */}
        <img
          src={logo}
          alt="logo"
          className="logo cursor-pointer"
          onClick={() => navigate("/")}
        />

        {/* Hamburger */}
        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiX /> : <HiMenu />}
        </button>

        {/* Menu */}
        <div className="nav-menu">
          <ul className="nav-list">
            {links.map((link) => {
              const id = link.toLowerCase().replace(/\s+/g, "-");

              return (
                <li key={link}>
                  <span
                    className="nav-link cursor-pointer"
                    onClick={() => handleScroll(id)}
                  >
                    {link}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
};
