import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Legacy from "./components/Legacy/Legacy";
import Contact from "./components/Contact/Contact";
import Opportunities from "./components/Opportunities/Opportunities";
import Footer from "./components/Footer/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Legacy/>
      <Opportunities/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;