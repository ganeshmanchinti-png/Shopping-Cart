import "./index.css";
import Cookies from "js-cookie";
import { Link, withRouter } from "react-router-dom";
import CartContext from "../context/CartContext";

const Header = (props) => {
  const onChangelogout = () => {
    const { history } = props;
    Cookies.remove("jwt_token");
    history.replace("/login");
  };

  return (
    <CartContext.Consumer>
      {(value) => {
        const { cartList } = value;
        const lengthItem = cartList.length;

        const renderCartItemCount = () => {
          return (
            <>
              {lengthItem > 0 ? (
                <span className="counter">{lengthItem}</span>
              ) : null}
            </>
          );
        };

        return (
          <div className="header-container">
            <div>
              <Link to="/" className="i">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                  className="header-logo"
                  alt="website logo"
                />
              </Link>
            </div>
            <ul>
              <Link to="/">
                <li className="header-list-item">Home</li>
              </Link>
              <Link to="/products">
                <li className="header-list-item">Products</li>
              </Link>
              <Link to="/cart">
                <li className="header-list-item">
                  Cart {renderCartItemCount()}
                </li>{" "}
              </Link>
            </ul>
            <button
              type="button"
              className="logout-button"
              onClick={onChangelogout}
            >
              Logout
            </button>
          </div>
        );
      }}
    </CartContext.Consumer>
  );
};
export default withRouter(Header);
