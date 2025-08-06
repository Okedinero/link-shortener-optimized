import React, { useState, useEffect } from "react";
import "./ShortenForm.css";
import LinkResult from "../LinkResult/LinkResult";

// () => {
//     const saved = localStorage.getItem("shortenedLinks");
//     return saved ? JSON.parse(saved) : [];
//   }

const ShortenForm = () => {
  const [input, setInput] = useState("");
  const [links, setLinks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("shortenedLinks", JSON.stringify(links));
  }, [links]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) {
      setError("Please add a link");
      return;
    }

    try {
      const res = await fetch(
        "https://corsproxy.io/?https://cleanuri.com/api/v1/shorten",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            url: input,
          }),
        }
      );

      const data = await res.json();
      console.log("CleanURI response:", data);

      if (data.result_url) {
        const newLink = {
          original: input,
          short: data.result_url,
        };
        setLinks([newLink, ...links]);
        setInput("");
        setError("");
      } else {
        setError("Invalid URL or something went wrong.");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <section className="shorten-section">
      <form onSubmit={handleSubmit} className="shorten-form">
        <div className="shorten-input-div">
          <input
            type="text"
            placeholder="Shorten a link here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={error ? "error" : ""}
          />
          <button type="submit">Shorten It!</button>
        </div>
        {error && <p className="error-message">{error}</p>}
      </form>

      <div className="links-list">
        {links.map((link, index) => (
          <LinkResult key={index} link={link} />
        ))}
      </div>
    </section>
  );
};

export default ShortenForm;
