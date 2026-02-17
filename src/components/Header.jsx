import React, { useState } from "react";
import "./Header.css";
import cartIcon from "../assets/cart icon.svg";

function Header({ cart, toggleCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [toast, setToast] = useState(null);

  const totalCount = cart.reduce((acc, item) => acc + item.count, 0);

  const closeMenu = () => setMenuOpen(false);
  const openLogin = () => setShowLogin(true);
  const closeLogin = () => setShowLogin(false);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    closeLogin();
    showToast("Login Successful! 🍕");
  };

  return (
    <div className="header-container">
      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div className="navbar-left">
          <h2 className="site-logo">PizzaShop</h2>
        </div>

        <div
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className={`menu ${menuOpen ? "show" : ""}`}>
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#menu" onClick={closeMenu}>
            Menu
          </a>
          <a href="#events" onClick={closeMenu}>
            Events
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
        </nav>

        <div className="navbar-right">
          <button className="login-button" onClick={openLogin}>
            Log in
          </button>
          <div className="cart-button" onClick={toggleCart}>
            <img src={cartIcon} alt="Cart" />
            {totalCount > 0 && <span className="cart-count">{totalCount}</span>}
          </div>
        </div>
      </header>

      {/* ================= LOGIN MODAL ================= */}
      {showLogin && (
        <div className="modal-overlay" onClick={closeLogin}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeLogin}>
              &times;
            </button>
            <h2>Login to PizzaShop</h2>
            <form onSubmit={handleLogin}>
              <input type="email" placeholder="Email" required />
              <input type="password" placeholder="Password" required />
              <button type="submit" className="submit-btn">
                Login
              </button>
            </form>
            <p>
              Don’t have an account?{" "}
              <span className="signup-link">Sign Up</span>
            </p>
          </div>
        </div>
      )}

      {/* ================= TOAST ================= */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default Header;
