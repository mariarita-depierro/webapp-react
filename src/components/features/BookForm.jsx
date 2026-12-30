import { useState, useEffect } from "react";
import { apiUrl } from "../../lib/vars";
import { useNavigate } from "react-router";

export default function BookForm({ updateID }) {
  const navigate = useNavigate();

  const [fields, setFields] = useState({
    title: "",
    author: "",
    description: "",
    price: 0,
    categoryId: 0,
  });

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function handleFetchData() {
      const response = await fetch(`${apiUrl}categories`);

      const data = await response.json();
      /* console.log(data); */

      setCategories(data);

      if (updateID) {
        const response = await fetch(`${apiUrl}books/${updateID}`);
        const data = await response.json();

        setFields({
          title: data.title,
          author: data.author,
          description: data.description,
          price: data.price,
          categoryId: data.category.id,
        });
      } else {
        setFields((actual) => ({ ...actual, categoryId: data[0].id }));
      }
    }
    handleFetchData();
  }, [updateID]);

  async function handleSubmit(e) {
    e.preventDefault();

    /* console.log(fields); */

    const callURL = updateID ? `${apiUrl}books/${updateID}` : `${apiUrl}books`;

    const method = updateID ? "PATCH" : "POST";

    // fetch
    const response = await fetch(callURL, {
      method,
      body: JSON.stringify(fields),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    navigate(`/books/${data.id}`); // redirect alla pagina di dettaglio del nuovo book appena creato
  }

  return (
    <form className="m-10" onSubmit={handleSubmit}>
      {/* Title */}
      <div className="flex flex-col">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={fields.title}
          className="my-3 px-2 py-1 border-2 border-dark-blue-navy rounded rounded-2l"
          onChange={(e) =>
            setFields((actual) => ({ ...actual, title: e.target.value }))
          }
        />
      </div>

      {/* Author */}
      <div className="flex flex-col">
        <label htmlFor="author">Author</label>
        <input
          id="author"
          type="text"
          value={fields.author}
          className="my-3 px-2 py-1 border-2 border-dark-blue-navy rounded rounded-2l"
          onChange={(e) =>
            setFields((actual) => ({ ...actual, author: e.target.value }))
          }
        />
      </div>

      {/* Description */}
      <div className="flex flex-col">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          type="text"
          rows={6}
          value={fields.description}
          className="my-3 px-2 py-1 border-2 border-dark-blue-navy rounded rounded-2l"
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              description: e.target.value,
            }))
          }
        ></textarea>
      </div>

      {/* Price */}
      <div className="flex flex-col">
        <label htmlFor="price">Price</label>
        <input
          id="price"
          type="number"
          value={fields.price}
          className="my-3 px-2 py-1 border-2 border-dark-blue-navy rounded rounded-2l"
          onChange={(e) =>
            setFields((actual) => ({ ...actual, price: e.target.value }))
          }
        />
      </div>

      {/* Category */}
      <div className="flex flex-col">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          className="my-3 px-2 py-1 border-2 border-dark-blue-navy rounded rounded-2l"
          value={fields.categoryId}
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              categoryId: Number(e.target.value),
            }))
          }
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className="my-3 px-3 py-2  bg-terracotta text-white rounded-2xl cursor-pointer font-bold"
      >
        Submit
      </button>
    </form>
  );
}
