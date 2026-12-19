import { Link } from "react-router";
import logo from "../assets/logo.jpg";
import Navbar from "../components/ui/NavBar";

export default function Header() {
  return (
    <header className="grid grid-cols-3 items-center bg-dark-blue-navy p-4 uppercase text-white">
      {/* logo */}
      <Link to="/" className="flex items-center gap-3">
        <img className="w-50 h-30 object-cover" src={logo} alt="logo" />
        <h1 className="text-lg font-semibold pt-1">My Library</h1>
      </Link>

      {/* navbar */}
      <div className="col-span-2 flex justify-end">
        <Navbar />
      </div>
    </header>
  );
}
