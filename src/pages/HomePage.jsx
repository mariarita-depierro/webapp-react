import { Link } from "react-router";

export default function HomePage() {
  return (
    <section>
      <h1 className="font-bold">Welcome to the Homepage</h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus,
        voluptatem? Aliquid beatae ipsum sint possimus in, deleniti quis
        consequatur quod ipsa eveniet qui iste officia ipsam quibusdam saepe
        voluptas molestiae?
      </p>

      <Link className="text-terracotta" to="/books">
        Visit Our Books
      </Link>
    </section>
  );
}
