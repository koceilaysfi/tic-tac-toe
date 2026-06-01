import Box from "./Box.jsx";
import Btn from "./Btn.jsx";
import { useState, useEffect } from "react";
import {
  isTargetArrayContainingAny,
  arraysDifference,
  selectIdsByPriority,
  selectIdsFirstPriority,
} from "../array.js";
import { FaRedo } from "react-icons/fa";
import ScoreBox from "./ScoreBox.jsx";
import { FaPlus } from "react-icons/fa6";

const Board = ({ options, children }) => {
  const [xScore, setXScore] = useState(0);
  const [oScore, setOScore] = useState(0);
  const [nmembGames, setNmembGames] = useState(0);

  const [isWin, setIsWin] = useState(false);

  const [xCombination, setXCombination] = useState([]);
  const [oCombination, setOCombination] = useState([]);

  const [mark, setMark] = useState("X");

  const isMultiPlayer = options.mode === "multi";
  const isDifficult = options.level === "difficult";

  const xCombinationLenght = xCombination.length;
  const oCombinationLenght = oCombination.length;

  const isFinish = xCombinationLenght + oCombinationLenght === 9;

  const isWinCombination = (combination) =>
    isTargetArrayContainingAny(winCombinations, combination);

  const handleScore = (winMark) => {
    if (winMark === "X") {
      setXScore((prev) => prev + 1);
    } else {
      setOScore((prev) => prev + 1);
    }
  };

  const handleBoxClickMultiPlayer = (boxId) => {
    if (isWin) {
      return;
    }
    if (mark === "X") {
      setXCombination([...xCombination, boxId]);
    } else {
      setOCombination([...oCombination, boxId]);
    }
    setMark(mark === "X" ? "O" : "X");
  };

  const handleBoxClickSinglePlayer = (boxId) => {
    if (isWin) {
      return;
    }
    const newXCombination = [...xCombination, boxId];
    setXCombination(newXCombination);
    if (xCombinationLenght + 1 >= 3 && isWinCombination(newXCombination)) {
      setIsWin(true);
      setMark("X");
      return;
    }
    const availableIds = arraysDifference(
      selectIdsByPriority(winCombinations, newXCombination),
      oCombination,
    );
    if (availableIds.length === 0) {
      return;
    }
    const oWinIds =
      oCombinationLenght >= 2
        ? arraysDifference(
            selectIdsFirstPriority(winCombinations, oCombination),
            newXCombination,
          )
        : [];

    const id = !isDifficult
      ? availableIds[Math.floor(Math.random() * 100) % availableIds.length]
      : oWinIds.length === 0
        ? availableIds[0]
        : oWinIds[0];

    const newOCombination = [...oCombination, id];
    setOCombination(newOCombination);
    if (oCombinationLenght + 1 >= 3 && isWinCombination(newOCombination)) {
      setIsWin(true);
      setMark("O");
    }
  };

  const checkWinMultiPlayer = () => {
    if (xCombinationLenght >= 3 || oCombinationLenght >= 3) {
      if (xCombinationLenght > oCombinationLenght) {
        if (isWinCombination(xCombination)) {
          setIsWin(true);
          setMark("X");
        }
      } else {
        if (isWinCombination(oCombination)) {
          setIsWin(true);
          setMark("O");
        }
      }
    }
  };

  const handleRestart = () => {
    setMark("X");
    setIsWin(false);
    setXCombination([]);
    setOCombination([]);
  };

  const handleNewGame = () => {
    setNmembGames(0);
    setOScore(0);
    setXScore(0);
    handleRestart();
  };

  useEffect(() => {
    if (isWin) {
      handleScore(mark);
    }
  }, [isWin]);

  useEffect(() => {
    if (isMultiPlayer && !isWin) {
      checkWinMultiPlayer();
    }
    if (isWin || isFinish) {
      setNmembGames((prev) => prev + 1);
    }
  }, [xCombination, oCombination, isWin]);

  return (
    <>
      <div className="score-container">
        <ScoreBox
          mark="X"
          score={xScore}
          text={isMultiPlayer ? "PLAYER X" : "YOU"}
        />
        <ScoreBox
          mark="D"
          score={nmembGames - xScore - oScore}
          text={"DRAWS"}
        />
        <ScoreBox
          mark="O"
          score={oScore}
          text={isMultiPlayer ? "PLAYER O" : "COMPUTER"}
        />
      </div>
      <div className="main-container">
        {isWin && (
          <h3>
            {!isMultiPlayer
              ? mark === "O"
                ? "Computer is "
                : "You are "
              : `${mark} is `}
            the Winner !
          </h3>
        )}
        {isFinish && !isWin && <h3>Draw !</h3>}{" "}
        {!isMultiPlayer && !isFinish && !isWin && (
          <div style={{ height: "22px" }}></div>
        )}
        {isMultiPlayer && !isFinish && !isWin && <h3>{mark}'s Turn</h3>}
        <div className="board-container">
          <div className="board">
            {boxIds.map((id) => {
              const isX = xCombination.includes(id);
              const isO = oCombination.includes(id);
              return (
                <Box
                  key={id}
                  isFilled={isX || isO}
                  mark={isX ? "X" : isO ? "O" : ""}
                  onClick={() =>
                    isMultiPlayer
                      ? handleBoxClickMultiPlayer(id)
                      : handleBoxClickSinglePlayer(id)
                  }
                />
              );
            })}
          </div>
          <div className="btn-container">
            <Btn
              className="primary-btn"
              value={"Restart"}
              onClick={handleRestart}
              icon={<FaRedo />}
            />
            <Btn
              className="primary-btn"
              value={"New Game"}
              onClick={handleNewGame}
              icon={<FaPlus />}
            />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

const winCombinations = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9],
  [1, 5, 9],
  [3, 5, 7],
];

const boxIds = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default Board;
