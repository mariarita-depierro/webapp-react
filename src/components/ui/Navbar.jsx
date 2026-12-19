import { NavLink } from "react-router";
import { navLinks } from "../../lib/vars";

export default function Navbar() {
  return (
    <nav>
      <ul className="flex flex-row items-center gap-4">
        {navLinks.map((link) => (
          <li key={link.label}>
            <NavLink
              className={({ isActive }) => (isActive ? "font-bold" : "")}
              to={link.path}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
