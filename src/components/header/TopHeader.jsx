import "./header.css"
import { Link } from "react-router"
import Logo from "../../Ecommerce img/img/logo.png"
import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import SearchBox from "./SearchBox";

function TopHeader() {

    const { CartItems , Favorites } = useContext(CartContext)
    return (
        <div className="top-header flex justify-between items-center">
                <Link className="logo" to="/"><img src={Logo} alt="Logo" /></Link>
                <SearchBox/>
                <div className="header-icons">

                    <div className="icon">
                        <Link to={"/Favorite"}>
                        <FaRegHeart />
                        <span className="count">{Favorites.length}</span>
                        </Link>
                    </div>

                    <div className="icon">
                        <Link to="/cart">
                            <TiShoppingCart />
                            <span className="count">{CartItems.length}</span>
                        </Link>
                    </div>
                </div>
        </div>
    )
}

export default TopHeader
