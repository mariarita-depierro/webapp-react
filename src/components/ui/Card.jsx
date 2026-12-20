import { Link } from "react-router";

export default function Card({ id, title, author, price, to }) {
  return (
    <div className="rounded p-4 border border-dark-blue-navy" key={id}>
      <h3 className="font-bold text-xl">{title}</h3>
      <p className="my-2">{author}</p>
      <p className="mb-2">{price} €</p>
      <Link
        to={`/books/${to}`}
        className="text-terracotta rounded-full border py-1 px-2"
      >
        View more details
      </Link>
    </div>
  );
}
