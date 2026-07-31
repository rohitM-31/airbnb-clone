import { useState } from "react";
import { FiMenu, FiSearch, FiGlobe } from "react-icons/fi";
import { FaAirbnb, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="navbar-logo" href="#" aria-label="Airbnb home">
          <FaAirbnb size={30} />
          <span>airbnb</span>
        </a>

        <button className="navbar-search" aria-label="Start a search">
          <span className="navbar-search-item">Anywhere</span>
          <span className="navbar-search-divider" />
          <span className="navbar-search-item">Any week</span>
          <span className="navbar-search-divider" />
          <span className="navbar-search-item navbar-search-guests">
            Add guests
          </span>
          <span className="navbar-search-icon">
            <FiSearch size={14} />
          </span>
        </button>

        <div className="navbar-right">
          <a className="navbar-host-link" href="#">
            Airbnb your home
          </a>
          <button className="icon-btn" aria-label="Language and region">
            <FiGlobe size={18} />
          </button>
          <div className="navbar-menu-wrap">
            <button
              className="navbar-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="true"
              aria-expanded={menuOpen}
            >
              <FiMenu size={16} />
              <FaUserCircle size={26} />
            </button>
            {menuOpen && (
              <div className="navbar-dropdown" role="menu">
                <a href="#" role="menuitem">
                  Sign up
                </a>
                <a href="#" role="menuitem">
                  Log in
                </a>
                <div className="navbar-dropdown-divider" />
                <a href="#" role="menuitem">
                  Airbnb your home
                </a>
                <a href="#" role="menuitem">
                  Help Center
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
