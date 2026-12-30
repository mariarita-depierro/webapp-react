import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BooksPage from "./pages/BooksPage";
import SingleBookPage from "./pages/SingleBookPage";
import AppLayout from "./layouts/AppLayout";
import NotFound from "./pages/NotFound";
import NewBookPage from "./pages/NewBookPage";
import UpdateBookPage from "./pages/UpdateBookPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/:id" element={<SingleBookPage />} />
          <Route path="/new-book/" element={<NewBookPage />} />
          <Route path="/update-book/:id" element={<UpdateBookPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
