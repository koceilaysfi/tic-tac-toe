const Btn = ({ className, value, onClick, icon }) => {
  return (
    <button className={className + " btn"} onClick={onClick}>
      {icon} {value}
    </button>
  );
};

export default Btn;
