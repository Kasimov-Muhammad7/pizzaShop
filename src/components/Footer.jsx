import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="container">
      <footer className="footer">
        <div className="footer-left">
          <h2 className="logo">pizzashop</h2>
          <p className="phone">+998 ( 95 ) 849-26-56</p>
        </div>

        <div className="footer-links">
          <div className="column">
            <h4>Home</h4>
            <ul>
              <li>To Order</li>
              <li>About us</li>
              <li>Events</li>
              <li>Menu</li>
            </ul>
          </div>

          <div className="column">
            <h4>Events</h4>
            <ul>
              <li>3 Pizza 1 Free Coffee</li>
              <li>2 Pizza for 1 Price</li>
              <li>Kitchen Tour</li>
            </ul>
          </div>

          <div className="column">
            <h4>Menu</h4>
            <ul>
              <li>Show All</li>
              <li>Seaproducts</li>
              <li>Vegan</li>
              <li>Meat</li>
            </ul>
          </div>

          <div className="column">
            <h4>About Us</h4>
            <ul>
              <li>Our History</li>
              <li>Why We?</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
