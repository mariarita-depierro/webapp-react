import { Link } from "react-router";

export default function HomePage() {
  return (
    <section>
      <h1 className="font-bold">Welcome to the Homepage</h1>
      <p className="p-4 italic">
        Se per te leggere vuol dire immergerti in un altro mondo, con le tue
        storie preferite sempre con te, questo è il giusto catalogo.
      </p>

      <Link className="text-terracotta" to="/books">
        Visit Our Books
      </Link>
    </section>
  );
}
