
import { Link, NavLink } from "react-router-dom";
import {
  Film,
  House,
  Search,
  PlusCircle
} from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">
          <Film size={27} />
        </span>

        <span>
          Ciné<span className="yellow">Maroc</span>
        </span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">
          <House size={17} />
          HOME
        </NavLink>

        <NavLink to="/recherche">
          <Search size={17} />
          MOVIES
        </NavLink>

        <NavLink to="/ajouter">
          <PlusCircle size={17} />
          AJOUTER
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
