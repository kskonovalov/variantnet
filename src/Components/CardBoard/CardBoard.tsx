import Column from "./Column";
import Card from "./Card";
import { type ColumnData } from "../../types";
import styles from "./style.module.scss";

type CardBoardProps = {
  cards: ColumnData[];
};

function CardBoard(props: CardBoardProps) {
  const { cards } = props;

  return (
    <section className={styles.container}>
      {cards.map((col) => (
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
