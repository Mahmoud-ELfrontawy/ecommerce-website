import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown, FaShare } from "react-icons/fa";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";
import FavoriteIcon from "../../page/favorite/CartFavorite";

function Product({ item }) {
    const navigate = useNavigate();
    const { CartItems, addToCart, AddToFavorites, Favorites, removeFromFavorite } =
        useContext(CartContext);

    const IsInCart = CartItems.some((i) => i.id === item.id);

    // Cart
    const handleAddToCart = () => {
        addToCart(item);
        toast.success(
            <div className="toast-wrapper">
                <img className="toast-image" src={item.images[0]} alt="" />
                <div className="toast-content">
                    <strong>{item.title}</strong>
                    added to Cart
                    <div>
                        <button onClick={() => navigate("/cart")} className="btn">
                            View Cart
                        </button>
                    </div>
                </div>
            </div>,
            { duration: 3500 }
        );
    };

    // Favorite
    const IsInFavorite = Favorites.some((i) => i.id === item.id);
    
    const handleAddToFavorites = () => {
        if (IsInFavorite) {
            removeFromFavorite(item.id);
            toast.error(`${item.title} Removed From Favorites`);
        } else {
            AddToFavorites(item);
            toast.success(`${item.title} added To Favorites`);
        }
    };

    return (
        <div to="/" className={`product ${IsInCart ? "in-cart" : ""}`}>
            <Link to={`/products/${item.id}`}>
                <span className="status-cart">
                    <FaCheck /> in Cart
                </span>

                <div className="img_product">
                    <img src={item.images[0]} alt="" />
                </div>
                <p className="name_product">{item.title}</p>
                <div className="stars flex">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaRegStarHalfStroke />
                </div>
                <p className="price">
                    <span>$ {item.price}</span>
                </p>
            </Link>

            <div className="icons">
                <span className="btn_addToCart" onClick={handleAddToCart}>
                    <FaCartArrowDown />
                </span>


                <FavoriteIcon isFavorite={IsInFavorite} onToggle={handleAddToFavorites} />

                <span>
                    <FaShare />
                </span>
            </div>
        </div>
    );
}

export default Product;
