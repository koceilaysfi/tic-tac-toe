import Btn from "./Btn.jsx";
import { FaSmile } from "react-icons/fa";
import { FaSkull } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";

const LevelConfiguration = ({ onConfig, onBack }) => {
  return (
    <div className="level-choose-container">
      <Btn
        className="primary-btn"
        value={"Easy"}
        onClick={() => onConfig("easy")}
        icon={<FaSmile />}
      />
      <Btn
        className="primary-btn"
        value={"Difficult"}
        onClick={() => onConfig("difficult")}
        icon={<FaSkull />}
      />
      <Btn
        className="primary-btn"
        value="Back to Menu"
        onClick={onBack}
        icon={<FaArrowLeft />}
      />
    </div>
  );
};

export default LevelConfiguration;
