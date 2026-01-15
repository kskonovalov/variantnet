import styles from "./style.module.scss";

type ColumnProps = {
  title?: string;
  children: React.ReactNode;
};

const Column = (props: ColumnProps) => {
  const { title, children } = props;
  return (
    <div className={styles.column}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.container}>{children}</div>
    </div>
  );
};

export default Column;
