import { useState, useEffect } from "react";
import { apiUrl } from "../lib/vars";
import Card from "../components/ui/Card";
import Spinner from "../components/ui/Spinner";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // fetch books
  useEffect(() => {
    async function handleFetchBooks() {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const response = await fetch(`${apiUrl}books`);

      const data = await response.json();
      console.log(data);

      setBooks(data);
      setIsLoading(false);
    }

    handleFetchBooks();
  }, []);

  return (
    <section>
      <h1 className="font-bold">BooksPage</h1>

      {/* lista di libri */}
      {isLoading ? (
        <Spinner />
      ) : (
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
      )}
    </section>
  );
}
