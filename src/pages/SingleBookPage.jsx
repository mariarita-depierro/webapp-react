import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { apiUrl } from "../lib/vars";
import Spinner from "../components/ui/Spinner";
import Alert from "../components/ui/Alert";
import DeleteBook from "../components/features/DeleteBook";

export default function SingleBookPage() {
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    async function handleFetchBook() {
      try {
        setIsLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 2000));

        const response = await fetch(`${apiUrl}books/${id}`);
        /* console.log(response); */

        if (!response.ok) {
          if (response.status === 404 || response.status === 400) {
            navigate("/404");
            return;
          } else {
            throw new Error("Error fetching your books, please try again.");
          }
        }

        const data = await response.json();
        /*  console.log(data); */

        setBook(data);
      } catch (e) {
        /* console.log(e.message); */
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }

    handleFetchBook();
  }, [id, navigate]);

  return (
    <section className="m-4">
      {isLoading && <Spinner />}

      {error !== "" && (
        <Alert type="bg-terracotta p-4 mt-4 text-xl text-white">{error}</Alert>
      )}

      {book !== null && (
        <>
          <div className="flex flex-col text-center ">
            <h2 className="font-bold uppercase mb-2">{book.title}</h2>
          </div>
          <div className="flex flex-col gap-y-1">
            <h3>
              <strong>Author:</strong> {book.author}
            </h3>
            <p>{book.description}</p>
            <span>
              <strong>Price:</strong> {book.price}€
            </span>

            <span className="text-terracotta mb-2">#{book.category.name}</span>
            <button className="flex gap-2 p-2 p w-20 border rounded-lg">
              Add
              <ShoppingCart />
            </button>
            <Link
              className="my-3 px-2 py-1  bg-cream text-dark-blue-navy
        border-2 border-dark-blue-navy rounded-2xl cursor-pointer font-bold"
              to={`/update-book/${id}`}
            >
              Edit book
            </Link>
            <DeleteBook id={id} />
          </div>
        </>
      )}
    </section>
  );
}
