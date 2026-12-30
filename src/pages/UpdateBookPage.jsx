import { useParams } from "react-router";
import BookForm from "../components/features/BookForm";

export default function UpdateBookPage() {
  const { id } = useParams();

  return (
    <section>
      <h1 className="font-bold">Update Your Book {id}</h1>

      <BookForm updateID={id} />
    </section>
  );
}
