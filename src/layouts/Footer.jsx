import logo from "../assets/logo.jpg";

export default function Footer() {
  return (
    <footer className="bg-dark-blue-navy p-4 text-center text-white">
      <img className="w-10 h-10" src={logo} alt="logo" />
      <strong>My Library</strong> &copy; {new Date().getFullYear()}
    </footer>
  );
}
