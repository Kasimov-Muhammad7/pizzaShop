import React from "react";
import "./Hero.css";
import mainImage from "../assets/main pizza.svg";
import pizza1 from "../assets/pizza 1.svg";
import fries1 from "../assets/fries 1.svg";

function Hero() {
  return (
    <div className="container">
      <main className="hero">
        <div className="infos">
          <h1 className="main-text">The Fastest Pizza Delivery</h1>
          <p className="desc">
            We will deliver juicy pizza for your family in 30 minutes, if the
            courier is late - <span>pizza is free!</span>
          </p>

          <div className="cooking">
            <p className="desc">Cooking process:</p>

            <iframe
              width="620"
              height="315"
              src="https://www.youtube.com/embed/PdBHNoljz40?si=NMaljPFVxxxaIK6M"
              title="YouTube video player"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>

            <div className="order-btns">
              <button className="menu-btn">Pizza-Menu</button>
            </div>
          </div>
        </div>

        <div className="images">
          <div className="mini-pizza">
            <img src={pizza1} alt="mini pizza image" loading="lazy" />
          </div>

          <div>
            <img src={mainImage} alt="pizza image" loading="lazy" />
          </div>

          <div className="fries">
            <img src={fries1} alt="mini fries image" loading="lazy" />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Hero;
