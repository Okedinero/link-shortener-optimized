import React from "react";
import "./Stats.css";
import brandIcon from "../../assets/icon-brand-recognition.svg";
import recordsIcon from "../../assets/icon-detailed-records.svg";
import customIcon from "../../assets/icon-fully-customizable.svg";

const Stats = () => {
  return (
    <section className="stats-section">
      <div className="stats-intro">
        <h2>Advanced Statistics</h2>
        <p>
          Track how your links are performing across the web with our advanced
          statistics dashboard.
        </p>
      </div>

      <div className="stats-cards-wrapper">
        <div className="line"></div>

        <div className="stats-card card-1">
          <div className="icon-circle">
            <img src={brandIcon} alt="Brand Recognition" />
          </div>
          <h3>Brand Recognition</h3>
          <p>
            Boost your brand recognition with each click. Generic links don’t
            mean a thing. Branded links help instill confidence in your content.
          </p>
        </div>

        <div className="stats-card card-2">
          <div className="icon-circle">
            <img src={recordsIcon} alt="Detailed Records" />
          </div>
          <h3>Detailed Records</h3>
          <p>
            Gain insights into who is clicking your links. Knowing when and
            where people engage with your content helps inform better decisions.
          </p>
        </div>

        <div className="stats-card card-3">
          <div className="icon-circle">
            <img src={customIcon} alt="Fully Customizable" />
          </div>
          <h3>Fully Customizable</h3>
          <p>
            Improve brand awareness and content discoverability through
            customizable links, supercharging audience engagement.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Stats;
