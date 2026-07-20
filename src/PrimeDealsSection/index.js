import { Component } from "react"
import Loader from "react-loader-spinner"
import "./index.css"
import Cookies from "js-cookie"
 

import ProductCard  from "../ProductCard"


const apiStatusContants = {
    initial : "INITIAL",
    success : "SUCCESS",
    failure : "FAILURE",
    inPrograss : "IN_PROGRASS"
}

class PrimeDealsSection extends Component{

    state = {primeDeals:[],apiStatus : apiStatusContants.initial}

    componentDidMount = () =>{
        this.getProudctItems()
    }

    getProudctItems = async () =>{

        this.setState({
                apiStatus: apiStatusContants.inPrograss,
                }) 
                 

        const token = Cookies.get("jwt_token")
        const url = "https://apis.ccbp.in/prime-deals"
        const options = {
            method : "GET",
            headers : {Authorization : `Bearer ${token}`}
        }

        const response = await fetch(url,options)
        
        const data = await response.json()
        if(response.ok === true){
            const updatedData = data.prime_deals.map(product => ({
        title: product.title,
        brand: product.brand,
        price: product.price,
        id: product.id,
        imageUrl: product.image_url,
        rating: product.rating,
      }))
      this.setState({
        primeDeals: updatedData,
        apiStatus : apiStatusContants.success
      })
    
        }else if (response.status === 401){
            this.setState({apiStatus : apiStatusContants.failure})
        }

    }


    renderPrimeDealsList = () => {
    const {primeDeals} = this.state
    return (
      <div>
        <h1 className="some">Exclusive Prime Deals</h1>
        <ul className="wave">
          {primeDeals.map(product => (
            <ProductCard productData={product} key={product.id} />
          ))}
        </ul>
      </div>
    )
    }


    renderPrimeDealsFailureView = () => (
    <img
      src="https://assets.ccbp.in/frontend/react-js/exclusive-deals-banner-img.png"
      alt="Register Prime"
      className="register-prime-image"
    />
  ) 

    renderLoadingView = () => (
    <div className="products-loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

   

    
    render(){

        const {apiStatus} = this.state 

        switch(apiStatus){
            case apiStatusContants.success:
                return this.renderPrimeDealsList()
            case apiStatusContants.failure:
                return this.renderPrimeDealsFailureView()
            case apiStatusContants.inPrograss:
                return this.renderLoadingView()
            default :
                return null
        }
    }

}

export default PrimeDealsSection