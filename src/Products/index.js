import Header from '../Header'
import AllproductsSection from '../AllproductsSection'
import PrimeDealsSection from "../PrimeDealsSection"


import "./index.css"

 const Products = () =>{

    return(

        <> 
        <Header />
        <div className="product-section">
            <PrimeDealsSection/>
            <AllproductsSection />
        </div>     
        
        </>
    )
 }

 export default Products