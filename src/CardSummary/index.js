import "./index.css"
import CartContext from "../context/CartContext"
import {Link} from "react-router-dom"

const CardSummary = () =>{

    

    return(<CartContext.Consumer>

        {value => {
            const {cartList} = value 

            const amountTotal = cartList.reduce((total,each) => total + each.price * each.quantity,0)

            return (
                    <div className="summary">
                        <h1 className="summary-heading">Total Amount : {amountTotal} </h1>
                        <p className="summary-para"> {cartList.length} Items in Cart</p>
                        <Link to="/products" className="line-w"><button className="button-summary" type='button'>Checkout</button></Link>
                    </div>
                      )
        }}
        </CartContext.Consumer>
        )
}

export default CardSummary