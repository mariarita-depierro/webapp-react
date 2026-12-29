import { useNavigate } from "react-router";
import { apiUrl } from "../../lib/vars";
import { toast } from "react-toastify";

export default function DeleteBook({ id }) {
  const navigate = useNavigate();

  async function handleDelete(e) {
    e.preventDefault();

    const hasAccepted = confirm("Are you sure you want to delete this post?");

    if (!hasAccepted) return;

    // Chiamata HTTP delete con id
    console.log("delete the book", id);
    const response = await fetch(`${apiUrl}books/${id}`, { method: "DELETE" });

    if (!response.ok) {
      if (response.status === 404) {
        toast.error("Book not found");
      }
      return;
    }

    toast.success("Book deleted successfully");
    navigate("/books");
  }

  return (
    <form onSubmit={handleDelete}>
      <button
        type="submit"
        className="my-3 px-2 py-1  bg-cream text-danger
        border-2 border-danger rounded-2xl cursor-pointer font-bold"
      >
        Delete Book
      </button>
    </form>
  );
}
