import React from "react";
import Banner from "./components/Banner";
import About from "./components/About";
import Contact from "./components/Contact";

import Products from "./components/Products";

function App() {
    return(
        <div>
          <Banner />
          <About />
          <Contact />
          <Products />
        </div>
    );
}

export default App;