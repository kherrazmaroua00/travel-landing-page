import React, { useContext } from "react";
import "./Section3.css";

// Assets
import first from "../../assets/first.png";
import second from "../../assets/second.png";
import third from "../../assets/third.png";
import greece from "../../assets/rome.png";
import rome from "../../assets/rome.png";

// Icons
import { FaRegBuilding } from "react-icons/fa";
import { BiMessageSquareDetail } from "react-icons/bi";
import { CiMap } from "react-icons/ci";
import { RiTelegram2Fill } from "react-icons/ri";
import { SlLike } from "react-icons/sl";

// Context
import { Context } from "../../Context";

export const Section3 = () => {
  const { state } = useContext(Context);
  const { darkMode } = state;

  const darkStyle = darkMode ? { color: "#fff" } : {};

  return (
    <div className="section3">
      {/* LEFT SIDE */}
      <div className="sec3left">
        <h1 style={darkStyle}>
          Book Your Next Trip <br />
          <span style={darkStyle}>In 3 Easy Steps</span>
        </h1>

        <div className="steps">
          {/* Step 1 */}
          <div className="step">
            <img src={first} alt="destination" />
            <div className="content">
              <h3 style={darkStyle}>Choose Destination</h3>
              <p style={darkStyle}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna,
                tortor tempus.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="step">
            <img src={second} alt="payment" />
            <div className="content">
              <h3 style={darkStyle}>Make Payment</h3>
              <p style={darkStyle}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna,
                tortor tempus.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="step">
            <img src={third} alt="airport" />
            <div className="content">
              <h3 style={darkStyle}>Reach Airport on Selected Date</h3>
              <p style={darkStyle}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna,
                tortor tempus.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="sec3right">
        {/* Main Card */}
        <div
          className="card "
          style={
            darkMode
              ? { boxShadow: "100px 15px 250px rgba(7, 233, 233, 0.64)" }
              : {}
          }
        >
          <img src={greece} alt="trip" />
          <div className="card-content">
            <h3>Trip To Greece</h3>

            <div className="info">
              <span>14-29 June</span>
              <p>by Robbin Joseph</p>
            </div>

            <p>
              <FaRegBuilding /> 24 people going
            </p>

            <div className="icons">
              <button aria-label="Message">
                <BiMessageSquareDetail fontSize={20} />
              </button>
              <button aria-label="Map">
                <CiMap fontSize={20} />
              </button>
              <button aria-label="Send">
                <RiTelegram2Fill fontSize={20} />
              </button>
              <button aria-label="Like">
                <SlLike fontSize={20} /> <span>5.42k</span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Card */}
        <div className="floating-card">
          <img src={rome} alt="rome" />
          <div className="floating-content">
            <p className="status">Ongoing</p>
            <h4>Trip to Rome</h4>
            <p className="progress-text">40% completed</p>
            <div className="progress-bar">
              <div className="progress"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
