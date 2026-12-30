import BookForm from "../components/features/BookForm";

export default function NewBookPage() {
  return (
    <section>
      <h1 className="font-bold text-terracotta text-xl mb-4">
        Create a new Book
      </h1>
      <BookForm />
    </section>
  );
}
