import "./index.css"
import {Component} from "react"
import ProductCard from "../ProductCard"
import FilterProduct from "../FilterProduct"
import {v4 as uuidv4} from "uuid"
import { MdKeyboardArrowLeft } from "react-icons/md";

const slideDownList=[
    {
        id:uuidv4(),
        value:"RECOMMENDED"
    },
    {
        id:uuidv4(),
        value:"NEWEST FIRST"
    },
    {
        id:uuidv4(),
        value:"POPULAR"
    },
    {
        id:uuidv4(),
        value:"PRICE:HIGH TO LOW"
    },
    {
        id:uuidv4(),
        value:"PRICE:LOW TO HIGH"
    }
]



class Home extends Component{
    state={initialProductsList:[],
        categoryList:[],
        specificCategory:''
    }

    componentDidMount(){
        this.renderApi()
    }
    renderApi=async()=>{
        const {specificCategory}=this.state

        const categoryResponse=await fetch(`https://fakestoreapi.com/products/categories`)
        const categoryData =await categoryResponse.json()
        const categoryDataList=categoryData.map((each)=>{
            return {
                id:uuidv4(),
                value: each
            }
        })

        let data
        if (specificCategory===""){
            const response=await fetch("https://fakestoreapi.com/products")
            data =await response.json()
            console.log(data)
        }
        else{
            const specificResponse=await fetch(`https://fakestoreapi.com/products/category/${specificCategory}`)
            data =await specificResponse.json()
            console.log(data)
        }

        this.setState({initialProductsList: [...data],categoryList:[...categoryDataList]})
    }

    changeCategory=(value)=>{
        this.setState({specificCategory: value},this.renderApi)
    }
    render(){
        const {initialProductsList,categoryList,specificCategory}=this.state
        return (
            <main className="main_container">
                <div className="desc_cont">
                    <div className="description">
                    <h1>DISCOVER OUR PRODUCTS</h1>
                    <p>Explore our diverse range of innovative, high-quality products crafted to meet your needs. Discover exceptional design, reliability, and performance.</p>
                </div>
                </div>

                <hr className="line_main"/>

                <div className="filter_container">
                    <div className="filter_cont">
                        <p>{initialProductsList.length} items</p>
                        <div className="filter_cont2">
                            <MdKeyboardArrowLeft/>
                            <p>HIDE FILTER</p>
                        </div>
                    </div>

                    <div>
                        <select className="select_cont">
                            {
                                slideDownList.map((each)=><option key={each.id}>{each.value}</option>)
                            }
                        </select>
                    </div>
                </div>
                <hr className="line_main"/>

                <div className="bottom_container">
                    <div className="product_filter_cont">
                        <FilterProduct categoryList={categoryList} changeCategory={this.changeCategory} specificCategory={specificCategory}/>
                    </div>

                    <ul className="product_container">
                        {
                            initialProductsList.map((each=><ProductCard details={each} key={each.id}/>))
                        }
                    </ul>
                </div>
            </main>
        )
    }
}
export default Home