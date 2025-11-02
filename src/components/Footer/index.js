import "./index.css"
import {Component} from "react"
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";


class Footer extends Component{
    render(){
        return (
            <footer className="footer_container">
                <div className="top_cont-footer">
                    <div>
                        <h3>BE THE FIRST TO KNOW</h3>
                        <p>Sign up for updates from metta mue</p>

                        <div>
                            <input type="email"/>
                            <button type="button">Subscribe Now</button>
                        </div>
                    </div>

                    <div>
                        <h3>CONTACT US</h3>
                        <p>+44 43399389383</p>
                        <p>customercare@gmail.com</p>
                    </div>
                </div>
                <hr className="footer_line"/>

                <div className="bottom_cont_footer">
                    <div>
                        <h3>Metta Muse</h3>
                        <p>About Us</p>
                        <p>Stories</p>
                        <p>Artisians</p>
                        <p>Boutiques</p>
                        <p>Contact Us</p>
                        <p>EU Compliances Docs</p>
                    </div>

                    <div>
                        <h3>Quick Links</h3>
                        <p>Order & Shopping</p>
                        <p>Join/Login as a seller</p>
                        <p>Payments & Pricing</p>
                        <p>Return & Refund</p>
                        <p>FAQ</p>
                        <p>Privacy policy</p>
                        <p>Terms & Conditions</p>
                    </div>

                    <div>
                        <h3>Follows Us</h3>
                        <div>
                            <FaInstagram className="social_media_icons"/>
                            <CiLinkedin className="social_media_icons"/>
                        </div>
                    </div>
                </div>
                <p className="copy_right_para">Copyright@mettamuse.All rights reserved.</p>
            </footer>
        )
    }
}
export default Footer