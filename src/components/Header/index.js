import "./index.css"
import {Component} from "react"
import { IoLogoElectron } from "react-icons/io5";

import { CiSearch } from "react-icons/ci";
import { GoHeart } from "react-icons/go";
import { IoBagRemoveOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { IoIosArrowDown } from "react-icons/io";

const slideItems=[
    {
        id: "shop",
        value:"SHOP"
    },
    {
        id: "skills",
        value:"SKILLS"
    },
    {
        id: "stories",
        value:"STORIES"
    },
    {
        id: "about",
        value:"ABOUT"
    },
    {
        id: "contactus",
        value:"CONTACT US"
    }
]

class Header extends Component{
    render(){
        return (
            <>
            <header className="head_cont">
                <div className="head_top_container">
                    <IoLogoElectron className="logo_style"/>
                    <h1 className="logo_heading">LOGO</h1>
                    <nav className="head-navigation">
                        <CiSearch className="icon_style"/>
                        <GoHeart className="icon_style"/>
                        <IoBagRemoveOutline className="icon_style"/>
                        <CgProfile className="icon_style"/>
                        <div className="language_cont">
                            <p className="language_para">ENG</p>
                            <IoIosArrowDown className="icon_style"/>
                        </div>
                    </nav>
                </div>

                <ul className="slide_cont">
                    {slideItems.map((each)=>{
                        return (
                            <li className="slide_list" key={each.id}>
                                <p className="slide_para">{each.value}</p>
                            </li>
                        )
                    })}
                </ul>
                
            </header>
            <hr className="line"/>
            </>
        )
    }
}
export default Header