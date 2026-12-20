import { useState, useEffect } from "react";
import { apiUrl } from "../lib/vars";
import Card from "../components/ui/Card";

export default function BooksPage() {
  const [books, setBooks] = useState([]);

  // fetch books
  useEffect(() => {
    async function handleFetchBooks() {
      const response = await fetch(`${apiUrl}books`);

      const data = await response.json();
      console.log(data);

      setBooks(data);
    }

    handleFetchBooks();
  }, []);

  return (
    <section>
      <h1 className="font-bold">BooksPage</h1>

      {/* lista di libri */}
      <div className="grid grid-cols-5 m-5 gap-2">
        {books.map((book) => (
          <Card
            key={book.id}
            title={book.title}
            author={book.author}
            price={book.price}
            to={book.id}
          />
        ))}
      </div>
    </section>
  );
}
