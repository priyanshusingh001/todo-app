import React from "react";
import "./navbar.css";
import { GiWhiteBook } from "react-icons/gi";
import { Link } from "react-router-dom"; // make sure Link is imported

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <b>
            <GiWhiteBook /> &nbsp;to do
          </b>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item mx-2">
              <Link className="nav-link active" to="/">
                home
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link active" to="/about">
                about us
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link active" to="/todo">
                to do
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link active btn-nav" to="/signup">
                sign up
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link active btn-nav" to="/signin">
                sign in
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link active btn-nav" to="/logout">
                log out
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
