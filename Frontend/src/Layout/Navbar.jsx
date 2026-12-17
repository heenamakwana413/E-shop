import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);

  const token = localStorage.getItem("userToken");
  const role = localStorage.getItem("userRole");
  const handleLogin = () => {
    navigate("/sign-in");
  };

  const handleRegistration = () => {
    navigate("/sign-up");
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      {/* Top Header */}
      <div className="container-fluid container-xl py-3 border-bottom">
        <div className="row align-items-center g-3">
          {/* Logo */}
          <div className="col-5 col-lg-3">
            <Link className="navbar-brand fw-bold fs-3" to="/">
              eStore
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="col-lg-5 order-3 order-lg-2 d-none d-lg-block">
            <form
              className="d-flex position-relative"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                className="form-control rounded-pill pe-5"
                type="search"
                placeholder="Search for products"
                aria-label="Search"
              />

              <button
                className="btn text-white rounded-pill position-absolute end-0 top-0"
                style={{
                  width: "70px",
                  height: "100%",
                  background: "#0a4db8",
                }}
                type="submit"
              >
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>
          </div>

          {/* Icons and Buttons */}
          <div className="col-7 col-lg-4 order-2 order-lg-3">
            <div className="d-flex align-items-center justify-content-end gap-2 gap-lg-3">
              {/* Mobile Search Icon */}
              <i
                className="fa-solid fa-magnifying-glass fs-5 mx-1 d-lg-none"
                style={{ cursor: "pointer" }}
                onClick={() => setShowSearch(!showSearch)}
              ></i>

              {/* User Icon */}

              <div className="dropdown">
                <button
                  className="btn border-0 bg-white text-dark"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  title="Profile"
                >
                  <i className="fa-regular fa-user fs-4"></i>
                </button>

                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
                  {token ? (
                    <>
                      <li>
                        <Link to="/my-account" className="dropdown-item py-2">
                          <i className="fa-regular fa-user me-2 text-primary"></i>
                          My Account
                        </Link>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <button
                          className="dropdown-item py-2 text-danger"
                          onClick={handleLogout}
                        >
                          <i className="fa-solid fa-right-from-bracket me-2"></i>
                          Logout
                        </button>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <button
                          className="dropdown-item py-2"
                          onClick={handleLogin}
                        >
                          <i className="fa-solid fa-right-to-bracket me-2 text-primary"></i>
                          Sign In
                        </button>
                      </li>

                      <li>
                        <button
                          className="dropdown-item py-2"
                          onClick={handleRegistration}
                        >
                          <i className="fa-solid fa-user-plus me-2 text-success"></i>
                          Sign Up
                        </button>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              {/* Wishlist Icon */}
              <Link
                to="/wishlist"
                className="text-dark text-decoration-none d-none d-lg-inline"
                title="Wishlist"
              >
                <i className="fa-regular fa-heart fs-4 mx-1 mx-lg-2"></i>
              </Link>

              {/* Cart Icon */}
              <Link
                to="/add-cart"
                className="text-dark text-decoration-none"
                title="Cart"
              >
                <i className="fa-solid fa-cart-shopping fs-4 mx-1 mx-lg-2"></i>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className={`${showSearch ? "" : "d-none"} d-lg-none mt-3`}>
          <form
            className="d-flex position-relative"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className="form-control rounded-pill pe-5"
              type="search"
              placeholder="Search for products"
              aria-label="Search"
            />

            <button
              className="btn text-white rounded-pill position-absolute end-0 top-0"
              style={{
                width: "60px",
                height: "100%",
                background: "#0a4db8",
              }}
              type="submit"
            >
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="navbar navbar-expand-lg border-bottom">
        <div className="container-fluid container-xl">
          {/* Toggle Button */}
          <button
            className="navbar-toggler ms-auto"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-3">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/shop">
                  Shop
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>

              {role === "admin" && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/manage-user">
                      Manage-user
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/manage-product">
                      Manage-product
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/manage-category">
                      Manage-Category
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
