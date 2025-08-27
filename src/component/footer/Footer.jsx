import React from "react";
import "./Footer.css";
import { FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";
import { useContext } from "react";
import { Context } from "../../Context";
export const Footer = () => {
  const { state } = useContext(Context);
  const { darkMode } = state;

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo + About */}
        <div className="footer-section about">
          <h2 className="logo">
            Travel<span>Now</span>
          </h2>
          <p>
            Explore the world with us. Your journey begins here with the best
            destinations, guidance, and travel tips.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#destinations">Destinations</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>Email: kh.mar0uua@gmail.com</p>
          <p>Phone: 06 97 .. .. .. </p>
          <p>Address:</p>
        </div>

        {/* Social Media */}
        <div className="footer-section social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} TravelNow. All rights reserved.</p>
      </div>
    </footer>
  );
};
