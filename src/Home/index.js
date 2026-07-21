import "./index.css";
import Header from "../Header";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="home-container">
    <Header />
    <div className="home-content-container">
      <div className="home-text-container">
        <h1 className="home-heading">Clothes That Get YOU Noticed</h1>
        <p className="home-description">
          Fashion is part of the daily air and it does not quite help that it
          changes all the time. Clothes have always been a marker of the era and
          we are in a revolution. Your fashion makes you been seen and heard
          that way you are. So, celebrate the seasons new and exciting fashion
          in your own way.
        </p>
        <Link to="/products" className="i">
          <button type="button" className="shop-now-button">
            Shop Now
          </button>
        </Link>
      </div>
      <div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
          alt="dresses to be noticed"
          className="home-desktop-img"
        />{" "}
      </div>
    </div>
  </div>
);

export default Home;
