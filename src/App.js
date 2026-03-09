import HeroSection from "./components/HeroSection/HeroSection";
import Products from "./components/Products/Products";
import About from "./components/About/About";
import WhyChoose from "./components/WhyChoose/WhyChoose";
import Footer from "./components/Footer/Footer";
import NavigationBar from "./components/Navbar/NavigationBar";
 import "./styles/main.css";
import Contact from "./components/Contact/Contact";
import Spices from "./components/Spices/Spices";
import Testimonials from "./components/Testimonials/Testimonials";
function App() {
  return (
    <>
    <NavigationBar/>
      <HeroSection/>
      <Products/>
      <About/>
      <WhyChoose/>
      <Contact/>
      <Spices/>
      <Testimonials/>
      <Footer/>
    </>
  );
}

export default App;