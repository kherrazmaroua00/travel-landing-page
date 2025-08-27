import React from "react";
import { Navbar } from "../navbar/Navbar";
import "./Head.css";
import header from "../../assets/header.png";
export const Head = () => {
  return (
    <header className="header" style={{ backgroundImage: `url(${header})` }}>
      <Navbar />
      <div className="header-content">
        <h1>Your next adventure is just one click away</h1>
        <a href="#" className="button btn">
          Book Now
        </a>
      </div>
    </header>
  );
};
