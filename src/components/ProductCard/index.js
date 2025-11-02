import "./index.css"
import {Component} from "react"

class ProductCard extends Component{
    render(){
        const {details}=this.props 
        const {image,title,price}=details
        return (
            <li className="product_list">
                <img src={image} alt={title} className="product_img"/>
                <p className="product_para">{title}</p>
                <p>price: {price}</p>
                <button type="button" className="product_button">Add To Cart</button>
            </li>
        )
    }
}
export default ProductCard