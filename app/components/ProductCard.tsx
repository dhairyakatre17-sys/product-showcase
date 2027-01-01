import PriceTag from "./PriceTag";

type Props = {
  title: string;
  price: number;
  inStock: boolean;
};

export default function ProductCard({ title, price, inStock }: Props) {
  return (
    <article className="card">
      <div className="card-accent" aria-hidden="true" />
      <h3>{title}</h3>
      <div className="card-details">
        <PriceTag amount={price} />
        <span className={inStock ? "status available" : "status sold-out"}>
          {inStock ? "In stock" : "Sold out"}
        </span>
      </div>
    </article>
  );
}
