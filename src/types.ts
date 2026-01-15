export type CardProps = {
  title: string;
  description?: string;
  tags?: string[];
  avatars?: string[];
};

export type ColumnData = {
  title: string;
  cards: CardProps[];
};
