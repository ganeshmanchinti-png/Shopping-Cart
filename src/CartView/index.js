import "./index.css"
import CartContext from "../context/CartContext"
import CartItem from "../CartItem"

const CartView = () =>{

    return(
    <CartContext.Consumer>
        {value => {
            const {cartList} = value 
            return(<ul>
            {cartList.map(eachItem => (
                <CartItem key={eachItem.id} cartItemDetails={eachItem} />
            ))}

            </ul>)

        }}
    </CartContext.Consumer>
 )
}

export default CartView