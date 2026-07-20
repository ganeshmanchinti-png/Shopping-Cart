import "./index.css"
import {Component} from "react"

import ProductCard from "../ProductCard"
import ProductsHeader from "../ProductsHeader"
import FiltersGroup from "../FiltersGroup"
import Cookies from "js-cookie"
import Loader from 'react-loader-spinner'


const categoryOptions = [
  {
    name: 'Clothing',
    categoryId: '1',
  },
  {
    name: 'Electronics',
    categoryId: '2',
  },
  {
    name: 'Appliances',
    categoryId: '3',
  },
  {
    name: 'Grocery',
    categoryId: '4',
  },
  {
    name: 'Toys',
    categoryId: '5',
  },
]

const sortbyOptions = [
  {
    optionId: 'PRICE_HIGH',
    displayText: 'Price (High-Low)',
  },
  {
    optionId: 'PRICE_LOW',
    displayText: 'Price (Low-High)',
  },
]

const ratingsList = [
  {
    ratingId: '4',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-four-stars-img.png',
  },
  {
    ratingId: '3',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-three-stars-img.png',
  },
  {
    ratingId: '2',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-two-stars-img.png',
  },
  {
    ratingId: '1',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rating-one-star-img.png',
  },
]



const apiStatusContants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inPrograss: 'IN_PROGRASS',
}

class  AllproductsSection  extends Component{

    state = { productsList : [],isLoading:false,activeOptionId: sortbyOptions[0].optionId,apiStatus: apiStatusContants.initial,
            searchInput : "",
            category : "",
            rating : ""
    }


    componentDidMount  = () =>{
        this.getProducts()
    }

    getProducts = async ()=>{
        this.setState({apiStatus: apiStatusContants.inPrograss})


        const token = Cookies.get("jwt_token")

        const {activeOptionId,searchInput,category,rating} = this.state

        const url = `https://apis.ccbp.in/products?sort_by=${activeOptionId}&title_search=${searchInput}&category=${category}&rating=${rating}`
        const options = {
            method : "GET",
            headers : {Authorization : `Bearer ${token}`}
        }

        const response = await fetch(url,options) 

        const data = await response.json()

        if (response.ok === true){
            const updatedData = data.products.map(product => ({
                    title: product.title,
                    brand: product.brand,
                    price: product.price,
                    id: product.id,
                    imageUrl: product.image_url,
                    rating: product.rating,
      }))
      this.setState({
        productsList: updatedData,
        apiStatus: apiStatusContants.success,
      })
        }else{
            this.setState({apiStatus : apiStatusContants.failure})
        }
        
    }

    onChangeoptionName = activeOptionId =>{
        this.setState({activeOptionId},this.getProducts)
    }


    renderProductsList = () =>{

        const {productsList,activeOptionId} = this.state

        if(productsList.length ===0){
            return this.renderNoProduct()
        }

        return(
            <div >
                <ProductsHeader activeOptionId={activeOptionId} sortbyOptions={sortbyOptions} onChangeoptionName={this.onChangeoptionName}/>
                <ul className="wave">
                    {productsList.map(eachItem => ( 
                        <ProductCard productData={eachItem} key={eachItem.id} />
                     ))}

                </ul>

            </div>
            
        )
    }


   renderLoader = () => (
    <div className="products-loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  ) 

  renderFailure = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
        className="image1"
        alt="products failure"
      />
    </div>
  )

  renderAllProductView = () =>{

    const {apiStatus} = this.state 
        switch(apiStatus){
            case apiStatusContants.success:
                return this.renderProductsList()
            case apiStatusContants.failure:
                return this.renderFailure()
            case apiStatusContants.inPrograss:
                return this.renderLoader()
            default :
            return null
        }
  }

  ///searchInput 


  onSearchInput = searchInput =>{
    this.setState({searchInput})
  }

  eachSearch = event =>{
    if(event.key === "Enter"){
        this.getProducts()
    }
  }

  onSearch = () =>{
    this.getProducts()
  } 

  //eachCategory 
  eachCategory = category =>{
    this.setState({category} , this.getProducts)
  }

  //eachRating 
  eachRating = rating =>{
    this.setState({rating} , this.getProducts)
  } 


    renderNoProduct = () => {
    return (
      <div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-no-products-view.png"
          alt="no products"
        />

        <h1 className="names">No Products Found</h1>

        <p className="names">We could not find any products. Try other filters.</p>
      </div>
    )
  }

   


    render(){

        const {isLoading} = this.state 
        return (
        <div className="all-products-section">
            <FiltersGroup  onSearchInput={this.onSearchInput} eachSearch={this.eachSearch} onSearch={this.onSearch} 
            eachCategory={this.eachCategory}
            ratingsList={ratingsList} eachRating={this.eachRating}
            categoryOptions={categoryOptions}/>
            { this.renderAllProductView()}
            
        </div>
    )
}
}

export default AllproductsSection