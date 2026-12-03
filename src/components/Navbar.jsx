import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="logo">🎵 Kodigo Music</h2>

            <div className="nav-links">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? "active" : ""
                    }
                >
                    Inicio
                </NavLink>

                <NavLink
                    to="/biblioteca"
                    className={({ isActive }) =>
                        isActive ? "active" : ""
                    }
                >
                    Mi Biblioteca
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;