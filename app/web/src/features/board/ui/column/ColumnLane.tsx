import "./ColumnLane.scss";
import CardItem from "../carditem/CardItem";

type Card = {
  id: string;
  title: string;
  position: number;
};

type Props = {
  title: string;
  items: Card[];
  onAdd: () => void;
  onOpen: (cardId: string) => void;
};

export default function ColumnLane({ title, items, onAdd, onOpen }: Props) {
  return (
    <section className="columnLane">
      <div className="columnLane__header">
        <div className="columnLane__title">{title}</div>
      </div>

      <div className="columnLane__list">
        {items.map((c) => (
          <CardItem key={c.id} title={c.title} onClick={() => onOpen(c.id)} />
        ))}
      </div>

      <button type="button" className="columnLane__add" onClick={onAdd}>
        + Add a card
      </button>
    </section>
  );
}
