import Btn from "./Btn.jsx";
import { FaUser } from "react-icons/fa";
import { FaUserFriends } from "react-icons/fa";
const ModeConfiguration = ({ onConfig }) => {
  return (
    <div className="mode-choose-container">
      <Btn
        className="primary-btn"
        value={"Solo"}
        onClick={() => onConfig("single")}
        icon={<FaUser />}
      />
      <Btn
        className="primary-btn"
        value={"With a Friend"}
        onClick={() => onConfig("multi")}
        icon={<FaUserFriends />}
      />
    </div>
  );
};

export default ModeConfiguration;
