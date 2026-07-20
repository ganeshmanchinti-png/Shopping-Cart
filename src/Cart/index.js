import Header from '../Header'
import CartView from "../CartView"
import CartContext  from '../context/CartContext'
import EmptyCartView from '../EmptyCartView'
import CardSummary from '../CardSummary'
import './index.css'

const Cart = () => (
  

<CartContext.Consumer>
  {value =>{
    const {cartList} = value 
    const cartItemslength  = cartList.length === 0
    

    return <>
    <Header />
    {cartItemslength ? <EmptyCartView /> :<div className="cart-container">
      {/* <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-img.png"
        alt="cart"
        className="cart-img"
      /> */}
      <h1 className='w'>My Cart</h1>
      <div>
        <CartView/>
      </div> 
      <div>
        <CardSummary/>
      </div>
    </div>}
  </>
    


  }}
  </CartContext.Consumer>
)
export default Cart