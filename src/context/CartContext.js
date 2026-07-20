import React from "react" 

const CartContext = React.createContext({
    cartList : [],
    addCartItem : () => {},
    deleteItem : () => {},
    incrementCartItemQuantity: () => {},
    decrementCartItemQuantity: () => {},
})


export default CartContext