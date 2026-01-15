import { useState } from "react";

import Header from "../Header";
import CardBoard from "../CardBoard";
import styles from "./style.module.scss";
import { COLUMNS_DATA } from "../../constants";

function Page() {
  const [columns, setColumns] = useState(COLUMNS_DATA);

  const handleAddColumns = () => {
    const newColumn = {
      title: `New Column ${columns.length + 1}`,
      cards: [
        {
          title: `New card ${columns.length + 1}`,
          description: `New card ${columns.length + 1} description`,
          tags: [`tag${columns.length + 1}`],
          avatars: ["/assets/images/avatar1.png"],
        },
      ],
    };
    setColumns([...columns, newColumn]);
  };

  const handleRemoveColumns = () => {
    if (columns.length === 0) return;
    setColumns(columns.slice(0, -1));
  };

  return (
    <section className={styles.container}>
      <Header title={"Design weekly"} tag={"h1"} />
      <p>A board to keep track of design progress.</p>
      <CardBoard cards={columns} />
      <div className={styles.actions}>
        <button onClick={handleAddColumns} className={styles.button}>
          Add column
        </button>
        {columns.length > 0 && (
          <button onClick={handleRemoveColumns} className={styles.button}>
            Remove column
          </button>
        )}
      </div>
    </section>
  );
}

export default Page;
