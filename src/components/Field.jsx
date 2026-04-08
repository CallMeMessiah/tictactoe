import styles from "./Field.module.css";
import { Cell } from "./Cell.jsx";
import { Children } from "react";

export const Field = ({
  field,
  currentPlayer,
  setCurrentPlayer,
  setField,
  WIN_PATTERNS,
  setIsGameEnded,
  isGameEnded,
  setIsDraw,
}) => {
  return (
    <FieldLayout
      field={field}
      currentPlayer={currentPlayer}
      setCurrentPlayer={setCurrentPlayer}
      setField={setField}
      WIN_PATTERNS={WIN_PATTERNS}
      setIsGameEnded={setIsGameEnded}
      isGameEnded={isGameEnded}
      setIsDraw={setIsDraw}
    ></FieldLayout>
  );
};

const FieldLayout = ({
  field,
  setField,
  currentPlayer,
  setCurrentPlayer,
  WIN_PATTERNS,
  setIsGameEnded,
  isGameEnded,
  setIsDraw,
}) => {
  const handleClick = (index) => {
    if (isGameEnded) return;
    if (field[index] !== "") {
      return;
    }
    const newField = [...field];
    newField[index] = currentPlayer;
    console.log(newField);
    setField(newField);

    for (let WIN_PATTERN of WIN_PATTERNS) {
      if (WIN_PATTERN.every((item) => newField[item] === currentPlayer)) {
        setIsGameEnded(true);
        console.log(true);
        return;
      }
    }
    if (newField.every((item) => item !== "")) {
      setIsDraw(true);
      setIsGameEnded(true);
      return;
    }
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");

    return;
  };

  return (
    <div className={styles.field}>
      {field.map((cell, index) => (
        <Cell
          key={index}
          onClick={() => {
            handleClick(index);
          }}
        >
          {cell}
        </Cell>
      ))}
    </div>
  );
};
