import React from "react";
import Nav from "./components/Nav";
import Routing from "./utils/Routing";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

function App() {
  return (
    <div>
      <Nav />
      <Routing />
      <BackToTop />
      <Footer />
    </div>
  );
}

export default App;
