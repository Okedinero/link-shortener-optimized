import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import ShortenForm from "./components/ShortenForm/ShortenForm";
import Stats from "./components/Stats/Stats";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ShortenForm />
      <Stats />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
