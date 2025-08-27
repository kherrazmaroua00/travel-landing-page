// App.jsx
import React, { useContext } from "react";
import { Head } from "./component/head/Head";
import Section1 from "./component/section1/Section1";
import { Section2 } from "./component/section2/Section2";
import { Section3 } from "./component/section3/Section3";
import { Section4 } from "./component/section4/Section4";
import { Footer } from "./component/footer/Footer";
import { Context } from "./Context";
const App = () => {
  const context = useContext(Context);
  const darkMode = context.state.darkMode;
  return (
    <div
      style={{
        backgroundColor: darkMode ? "#333" : "#fff",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      <Head />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Footer />
    </div>
  );
};

export default App;
