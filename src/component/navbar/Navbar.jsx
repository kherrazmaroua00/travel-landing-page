import React from "react";
import "./Navbar.css";
import logo from "/Users/mac/travel-landing-page/src/assets/logo.png";
import Toggle from "../Toggle/Toggle";
export const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <img src={logo} alt="Logo" />
        <Toggle />
      </div>
      <div className="menu">
        <ul className="nav-links">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Destinations</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
          <li>
            <a href="#" className="login">
              login
            </a>
          </li>
        </ul>

        <button className="button">sign up</button>
      </div>
    </div>
  );
};
