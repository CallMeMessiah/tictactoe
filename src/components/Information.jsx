import styles from "./Information.module.css";

export const Information = ({ children, isGameEnded }) => {
  return (
    <InformationLayout isGameEnded={isGameEnded}>{children}</InformationLayout>
  );
};

const InformationLayout = ({ children, isGameEnded }) => {
  return (
    <div hidden={isGameEnded} className={styles.header}>
      {children}
    </div>
  );
};
