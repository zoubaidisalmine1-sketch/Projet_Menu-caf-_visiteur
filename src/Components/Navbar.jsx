import { NavLink, Outlet } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "transparent" }}>
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <img
              src="/logo.png"
              alt="Mon Café"
              style={{ height: "70px", width: "auto" }}
            />
          </a>

          <div className="d-flex gap-3">
            <NavLink
              className={({ isActive }) =>
                isActive ? "nav-link fw-bold" : "nav-link"
              }
              style={{ color: "#49382c", fontSize: "18px" }}
              to="/"
            >
              Accueil
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                isActive ? "nav-link fw-bold" : "nav-link"
              }
              style={{ color: "#49382c", fontSize: "18px" }}
              to="catalog"
            >
              Catalogue
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                isActive ? "nav-link fw-bold" : "nav-link"
              }
              style={{ color: "#49382c", fontSize: "18px" }}
              to="contact"
            >
              Contact
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                isActive ? "nav-link fw-bold" : "nav-link"
              }
              style={{ color: "#49382c", fontSize: "18px" }}
              to="stat"
            >
              Statistiques
            </NavLink>
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
};

export default Navbar;