import React from "react";
import "./Hero.css";
import illustration from "../../assets/illustration-working.svg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          More than just <br />
          shorter links
        </h1>
        <p>
          Build your brand’s recognition and get detailed <br />
          insights on how your links are performing.
        </p>
        <a href="#" className="get-started-btn">
          Get Started
        </a>
      </div>
      <div className="hero-image">
        <img src={illustration} alt="Working Illustration" />
      </div>
    </section>
  );
};

export default Hero;
