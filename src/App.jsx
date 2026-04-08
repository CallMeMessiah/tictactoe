import { useState } from "react";
import { Field } from "./components/Field";
import { Information } from "./components/Information";
import styles from "./App.module.css";

export const App = () => {
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [isGameEnded, setIsGameEnded] = useState(false);
  const [isDraw, setIsDraw] = useState(false);
  const [field, setField] = useState(["", "", "", "", "", "", "", "", ""]);
  const WIN_PATTERNS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // Варианты побед по горизонтали
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // Варианты побед по вертикали
    [0, 4, 8],
    [2, 4, 6], // Варианты побед по диагонали
  ];

  return (
    <AppLayout
      field={field}
      currentPlayer={currentPlayer}
      setCurrentPlayer={setCurrentPlayer}
      setField={setField}
      setIsGameEnded={setIsGameEnded}
      WIN_PATTERNS={WIN_PATTERNS}
      isGameEnded={isGameEnded}
      setIsDraw={setIsDraw}
      isDraw={isDraw}
    ></AppLayout>
  );
};

const AppLayout = ({
  field,
  currentPlayer,
  setCurrentPlayer,
  setField,
  WIN_PATTERNS,
  setIsGameEnded,
  isGameEnded,
  setIsDraw,
  isDraw,
}) => {
  return (
    <>
      <div className={styles.winner} hidden={!isGameEnded}>
        {isDraw === true ? "Ничья" : `Победа ${currentPlayer}!`}
      </div>
      <Information isGameEnded={isGameEnded}>
        {" "}
        Очередь: {currentPlayer}
      </Information>
      <Field
        field={field}
        currentPlayer={currentPlayer}
        setCurrentPlayer={setCurrentPlayer}
        setField={setField}
        WIN_PATTERNS={WIN_PATTERNS}
        setIsGameEnded={setIsGameEnded}
        isGameEnded={isGameEnded}
        setIsDraw={setIsDraw}
        isDraw={isDraw}
      ></Field>
      <button
        className={styles.button}
        onClick={() => {
          setField(["", "", "", "", "", "", "", "", ""]);
          setIsGameEnded(false);
          setCurrentPlayer("X");
          setIsDraw(false);
        }}
      >
        restart
      </button>
    </>
  );
};
