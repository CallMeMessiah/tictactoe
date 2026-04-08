import styles from "../components/Cell.module.css";

export const Cell = ({ onClick, children }) => {
  return (
    <>
      <button className={styles.cell} onClick={onClick}>
        {children}
      </button>
    </>
  );
};
