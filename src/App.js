import CartContext from "./context/CartContext";

import { Component } from "react";

import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";

import Products from "./Products";
import Home from "./Home";
import Cart from "./Cart";
import NotFound from "./NotFound";
import ProductItemDetails from "./ProductItemDetails";

import LoginForm from "./LoginForm";

class App extends Component {
  state = { cartList: [] };

  addCartItem = (product) => {
    const { cartList } = this.state;

    const isItemExists = cartList.find((each) => each.id === product.id);

    if (isItemExists) {
      this.setState({
        cartList: cartList.map((eachItem) => {
          if (eachItem.id === product.id) {
            return {
              ...eachItem,
              quantity: eachItem.quantity + product.quantity,
            };
          }
          return eachItem;
        }),
      });
    } else {
      this.setState({ cartList: [...cartList, product] });
    }
  };

  incrementCartItemQuantity = (id) => {
    const { cartList } = this.state;

    this.setState({
      cartList: cartList.map((eachItem) => {
        if (eachItem.id === id) {
          return { ...eachItem, quantity: eachItem.quantity + 1 };
        }
        return eachItem;
      }),
    });
  };

  decrementCartItemQuantity = (id) => {
    const { cartList } = this.state;
    const findItem = cartList.find((each) => each.id === id);

    if (findItem.quantity === 1) {
      this.setState({
        cartList: cartList.filter((eachItem) => eachItem.id !== id),
      });
    } else {
      this.setState({
        cartList: cartList.map((each) => {
          if (each.id === id) {
            return { ...each, quantity: each.quantity - 1 };
          }
          return each;
        }),
      });
    }
  };

  deleteItem = (id) => {
    const { cartList } = this.state;

    const filterData = cartList.filter((eachItem) => eachItem.id !== id);
    this.setState({ cartList: filterData });
  };

  render() {
    const { cartList } = this.state;
    return (
      <BrowserRouter>
        <CartContext.Provider
          value={{
            cartList,
            addCartItem: this.addCartItem,
            deleteItem: this.deleteItem,
            incrementCartItemQuantity: this.incrementCartItemQuantity,
            decrementCartItemQuantity: this.decrementCartItemQuantity,
          }}
        >
          <Switch>
            <Route exact path="/login" component={LoginForm} />
            <ProtectedRoute exact path="/" component={Home} />
            <ProtectedRoute exact path="/cart" component={Cart} />
            <ProtectedRoute exact path="/products" component={Products} />
            <ProtectedRoute
              exact
              path="/products/:id"
              component={ProductItemDetails}
            />
            <Route path="/not-found" component={NotFound} />
            <Redirect to="not-found" />
          </Switch>
        </CartContext.Provider>
      </BrowserRouter>
    );
  }
}

export default App;
