import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { ToastContainer } from "react-toastify";

export default function AppLayout() {
  return (
    <div className="flex flex-col min-h-dvh bg-cream border-4 border-double border-terracotta">
      <Header />
      <main className="flex-1 p-4">
        <Outlet />
      </main>
      <ToastContainer position="bottom-right" theme="dark" />
      <Footer />
    </div>
  );
}
