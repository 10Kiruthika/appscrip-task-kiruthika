import "./index.css"
import {Component} from "react"

class FilterProduct extends Component{
    clickCategoryItem=(event)=>{
        const {changeCategory}=this.props
        changeCategory(event.target.value)
    }
    render(){
        const {categoryList,specificCategory}=this.props
        return (
            <div className="category_filter">
                <select onChange={this.clickCategoryItem} value={specificCategory}>
                    {categoryList.map((each)=>{
                        return (
                            <option key={each.id} value={each.value}>
                                {each.value}
                            </option>
                        )
                    })}
                </select>
            </div>
        )
    }
}
export default FilterProduct