import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'

import CartContext from "../context/CartContext"

import './index.css'

const CartItem = props => (
  <CartContext.Consumer>
    {value => {
      const {deleteItem,incrementCartItemQuantity,decrementCartItemQuantity} = value
      const {cartItemDetails} = props
      const {id, title, brand, quantity, price, imageUrl} = cartItemDetails

      const onDeleteCartItem = () => {
        deleteItem(id)
      }

      const onincrementCart = ()=>{
        incrementCartItemQuantity(id)
      }

      const ondecrementCart = () => {
        decrementCartItemQuantity(id)
      }

      return (
        <li className="cart-item">
          <img className="cart-product-image" src={imageUrl} alt={title} />
          <div className="cart-item-details-container">
            <div className="cart-product-title-brand-container">
              <p className="cart-product-title">{title}</p>
              <p className="cart-product-brand">by {brand}</p>
            </div>
            <div className="cart-quantity-container">
              <button type="button" className="quantity-controller-button" onClick={ondecrementCart}>
                <BsDashSquare color="white" size={12} />
              </button>
              <p className="cart-quantity">{quantity}</p>
              <button type="button" className="quantity-controller-button" onClick={onincrementCart}>
                <BsPlusSquare color="white" size={12} />
              </button>
            </div>
            <div className="total-price-delete-container">
              <p className="cart-total-price">Rs {price * quantity}/-</p>
               
            </div>
          </div>
          <button
            className="delete-button"
            type="button"
            onClick={onDeleteCartItem}
          >
            <AiFillCloseCircle color="white" size={20} />
          </button>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default CartItem
