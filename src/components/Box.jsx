import { useState } from "react";
const Box = ({ isFilled, mark, onClick }) => {
  const handleClick = () => {
    if (isFilled) {
      return;
    }
    onClick();
  };
  return (
    <div onClick={handleClick} className={"box"}>
      <span className={mark === "X" ? "blue-mark" : "red-mark"}>{mark}</span>
    </div>
  );
};
export default Box;
