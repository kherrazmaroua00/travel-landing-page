import React from "react";
import "./Section4.css";
import Toggle from "../Toggle/Toggle";
import { useContext } from "react";
import { Context } from "../../Context";
export const Section4 = () => {
  const { state } = useContext(Context);
  const { darkMode } = state;

  return (
    <div className="section4">
      <h1 style={darkMode ? { color: "#fff" } : {}}>
        We’d Love to Hear From You
      </h1>
      <input
        type="text"
        placeholder="Email"
        style={darkMode ? { background: "#b7b6b6ff", color: "#fff" } : {}}
      />
      <input
        type="text "
        placeholder="Notes"
        style={darkMode ? { background: "#b7b6b6ff", color: "#fff" } : {}}
      />
      <button className="button"> Send</button>
    </div>
  );
};
