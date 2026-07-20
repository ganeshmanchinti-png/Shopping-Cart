import "./index.css"
import {BsSearch} from 'react-icons/bs'

const FiltersGroup = props =>{
    const{onSearchInput,eachSearch,clearSearch,onSearch,
        categoryOptions ,eachCategory,
        ratingsList,eachRating


    } = props


    const searchInput = event =>{
        onSearchInput(event.target.value)
    }

     

    return (

        <div className="filters-section"> 
                <div className="search-container">
                <input
                    type="search"
                    className="search-input"
                    placeholder="Search" 
                    onChange={searchInput}
                    onKeyDown={eachSearch}
                />
                <button type="button" className="search-button">
                    <BsSearch className="search-icon" onClick={onSearch}/>
                </button>
                </div>
                <div className="category-container">
                    <h1 className="category-heading">Category</h1>
                    <ul className="category-list">
                        {categoryOptions.map(each =>(
                            <li key={each.categoryId} className="category-item" onClick={()=> eachCategory(each.categoryId)}>{each.name}</li>
                        ))}
                    </ul>
                </div>

                <div  className="category-container">
                    <h1 className="category-heading">Rating</h1>
                    <ul  >
                        {ratingsList.map(each =>(
                            <li key={each.ratingId} className="rating-item" onClick={()=> eachRating(each.ratingId)}>
                                <img src={each.imageUrl} className="rating-image" alt="ratings"/>
                            </li>
                        ))}
                    </ul>
                </div>
        </div>
    )
}

export default FiltersGroup
