import React from "react";
import "./Section1.css";
import travelerIcon from "../../assets/travelerIcon.png";
import planeIcon from "../../assets/planeIcon.png";
import hotelIcon from "../../assets/hotelIcon.png";
import bookingIcon from "../../assets/bookingIcon.png";
import { useContext } from "react";
import { Context } from "../../Context";
const services = [
  {
    id: 1,
    title: "Trusted by Travelers",
    description: "Rated highly by thousands of happy explorers",
    icon: travelerIcon,
  },
  {
    id: 2,
    title: "Wide Destinations",
    description: "Over 100+ places to explore worldwide.",
    icon: planeIcon,
  },
  {
    id: 3,
    title: "Best Hotels & Stays",
    description: "Hand-picked hotels with top comfort and service",
    icon: hotelIcon,
  },
  {
    id: 4,
    title: "Easy & Secure Booking",
    description: "Simple process with trusted payment options.",
    icon: bookingIcon,
  },
];

const Section1 = () => {
  const context = useContext(Context);
  const darkMode = context.state.darkMode;
  return (
    <section
      className="services"
      style={{
        backgroundColor: darkMode ? "#333" : "#fff",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      <h2 style={{ color: darkMode ? "#fff" : "#000" }}>
        We Offer Best Services
      </h2>
      <div className="services-container">
        {services.map((service) => (
          <div
            key={service.id}
            className="service-card"
            style={darkMode ? { backgroundColor: "#ffffffed" } : {}}
          >
            <img src={service.icon} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Section1;
