import React from "react";

const ScoreBox = ({ mark, score, text }) => {
  return (
    <div className="box score-box second-btn">
      <div className="score-owener">{text}</div>
      <div
        className={mark === "X" ? "blue-mark" : mark === "O" ? "red-mark" : ""}
      >
        {score}
      </div>
    </div>
  );
};

export default ScoreBox;
