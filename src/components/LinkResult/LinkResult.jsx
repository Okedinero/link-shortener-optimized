import React, { useState } from "react";
import "./LinkResult.css";

const LinkResult = ({ link }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(link.short).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="link-card">
      <p className="original">{link.original.slice(0, 60).concat("...")}</p>
      <div className="right-side">
        <a href={link.short} target="_blank" rel="noreferrer">
          {link.short}
        </a>
        <button onClick={handleCopy} className={copied ? "copied" : ""}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
};

export default LinkResult;
