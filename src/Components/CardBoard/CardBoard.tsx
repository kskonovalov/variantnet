import Column from "./Column";
import Card from "./Card";
import styles from "./style.module.scss";
import { COLUMNS_DATA } from "../../constants";

function CardBoard() {
  return (
    <section className={styles.container}>
      {COLUMNS_DATA.map((col) => (
        <Column key={col.title} title={col.title}>
          {col.cards.map((card) => (
            <Card key={`${col.title}-${card.title}`} {...card} />
          ))}
        </Column>
      ))}
    </section>
  );
}

export default CardBoard;
