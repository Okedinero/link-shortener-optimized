import React from "react";
import "./Footer.css";
import logo from "../../assets/logo.svg";
import pinterest from "../../assets/icon-pinterest.svg";
import facebook from "../../assets/icon-facebook.svg";
import instagram from "../../assets/icon-instagram.svg";
import twitter from "../../assets/icon-twitter.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <img src={logo} alt="Shortly Logo" className="footer-logo" />
      <div className="footer-links">
        <div>
          <h4>Features</h4>
          <ul>
            <li>
              <a href="#">Link Shortening</a>
            </li>
            <li>
              <a href="#">Branded Links</a>
            </li>
            <li>
              <a href="#">Analytics</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Resources</h4>
          <ul>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">Developers</a>
            </li>
            <li>
              <a href="#">Support</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Our Team</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-icons">
        <a href="">
          <img src={facebook} alt="" />
        </a>
        <a href="">
          <img src={twitter} alt="" />
        </a>
        <a href="">
          <img src={pinterest} alt="" />
        </a>
        <a href="">
          <img src={instagram} alt="" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
