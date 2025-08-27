import { useContext } from "react";
import "./Toggle.css";
import { IoSunnyOutline } from "react-icons/io5";
import { MdBedtime } from "react-icons/md";
import { Context } from "/Users/mac/travel-landing-page/src/Context.jsx";

function Toggle() {
  const context = useContext(Context);
  const darkMode = context.state.darkMode;
  const jj = () => {
    context.dispatch({ type: "toggle" });
    console.log("darkMode now:", !context.state.darkMode);
  };

  return (
    <div className="toggle" onClick={jj}>
      <IoSunnyOutline />
      <MdBedtime />
      <div
        className="tbtn"
        style={darkMode ? { left: "34px" } : { left: "1px" }}
      ></div>
    </div>
  );
}

export default Toggle;
