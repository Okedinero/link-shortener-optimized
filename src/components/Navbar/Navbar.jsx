import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.svg";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <img src={logo} alt="Shortly Logo" className="logo" />

        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>

        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li>
            <a href="#">Features</a>
          </li>
          <li>
            <a href="#">Pricing</a>
          </li>
          <li>
            <a href="#">Resources</a>
          </li>
        </ul>
        <div className={`nav-buttons ${isOpen ? "open" : ""}`}>
          <a href="#" className="login">
            Login
          </a>
          <a href="#" className="signup">
            Sign Up
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
