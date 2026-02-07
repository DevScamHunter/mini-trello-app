import './CardItem.scss';

type Props = {
  title: string;
  onClick: () => void;
};

export default function CardItem({ title, onClick }: Props) {
  return (
    <div className="cardItem" onClick={onClick}>
      {title}
    </div>
  );
}