import React, { useState } from "react";
import { Link } from "react-router-dom";


const Navbar = () => {

const [menuOpen, setMenuOpen] = useState(false); 

const toggleMenu = () => {
setMenuOpen(prev => !prev);
};

const closeMenu = () => {

setMenuOpen(false);
};


const navClassName = menuOpen
? "nav-links open"
: "nav-links";

return (
<nav className="navbar">
<div className="container nav-container">

    <div className="logo">
      Dr. Maya Reynolds
    </div>

    <div
      className={`hamburger ${menuOpen ? "active" : ""}`}
      onClick={toggleMenu}
    >
      <span />
      <span />
      <span />
    </div>

    <ul className={navClassName}>
      <li>
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>
      </li>

      <li>
        <Link to="/service" onClick={closeMenu}>
          Services
        </Link>
      </li>

      <li>
        <Link to="/office" onClick={closeMenu}>
          Office
        </Link>
      </li>

      <li>
        <Link to="/contact" onClick={closeMenu}>
          Contact
        </Link>
      </li>
    </ul>

    {/* CTA button */}
    <Link
      to="/contact"
      className="btn-nav"
      onClick={closeMenu}
    >
      Book Consultation
    </Link>

  </div>
</nav>


);
};

export default Navbar;