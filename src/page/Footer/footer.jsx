import { FaPhoneAlt } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaCaretRight } from "react-icons/fa";
import "./footer.css"
import whiteLogo from "../../Ecommerce img/img/whiteImage2.jpg"
import Payment from "../../Ecommerce img/img/payment_method.png"

function Footer() {
    return (
        <footer>
            <div className="container">

                <div className="big_row">
                    <img className="logo_footer" src={whiteLogo} alt="" />

                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi, vero?</p>

                        <div className="icons_footer">
                            <a href="#"><FaPhoneAlt/></a>
                            <a href="#"><FaFacebookF/></a>
                            <a href="#"><FaInstagram/></a>
                            <a href="#"><FaXTwitter/></a>
                        </div>
                </div>

                <div className="row">
                    <h4>Find It Fast</h4>

                    <div className="links">
                        <a href="#"><FaCaretRight/> Laptops & Computers </a>
                        <a href="#"><FaCaretRight/> Smart Phones & Tablets</a>
                        <a href="#"><FaCaretRight/> TV & Audio</a>
                        <a href="#"><FaCaretRight/> Appliances</a>
                        <a href="#"><FaCaretRight/> Jewelry & Watches</a>
                    </div>
                </div>


                <div className="row">
                    <h4>Quick Links</h4>

                    <div className="links">
                        <a href="#"><FaCaretRight/> Your Account </a>
                        <a href="#"><FaCaretRight/> Returns & Exchanges</a>
                        <a href="#"><FaCaretRight/> Shipping & Delivery</a>
                        <a href="#"><FaCaretRight/> Estimated Delivery Time</a>
                        <a href="#"><FaCaretRight/> Purchase Hisotry</a>
                    </div>
                </div>


                <div className="row">
                    <h4>Service us</h4>

                    <div className="links">
                        <a href="#"><FaCaretRight/> Support Center</a>
                        <a href="#"><FaCaretRight/> Term & Conditions</a>
                        <a href="#"><FaCaretRight/> Privacy Policy</a>
                        <a href="#"><FaCaretRight/> Help</a>
                        <a href="#"><FaCaretRight/> FAQS</a>
                    </div>
                </div>
            </div>

            <div className="bottom_footer">
                <div className="container">
                    <p>&copy; <span>Mahmoud Store.</span> All Rights Reserved.</p>

                    <div className="payment_img">
                        <img src={Payment} alt="" />
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer