import { FaRegStarHalfStroke, FaShare, FaStar } from "react-icons/fa6"
import { TbShoppingCart } from "react-icons/tb"
import { CartContext } from "../../components/Context/CartContext"
import { useContext } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router"
import FavoriteIcon from "../../page/favorite/CartFavorite";

function ProductInfo({ product }) {

    const { CartItems, addToCart, AddToFavorites, Favorites, removeFromFavorite } = useContext(CartContext)

    const IsInCart = CartItems.some(i => i.id === product.id)

    const navigate = useNavigate()

    const handleAddToCart = () => {
        addToCart(product)

        toast.success(
            <div className="toast-wrapper">
                <img className="toast-image" src={product.images[0]} alt="" />

                <div className="toast-content">
                    <strong>{product.title}</strong>
                    added to Cart
                    <div>
                        <button onClick={() => navigate('/cart')} className="btn">View Cart</button>
                    </div>
                </div>
            </div>
            , { duration: 3500 }
        )
    }

    // Favorite
    const IsInFavorite = Favorites.some((i) => i.id === product.id);

    const handleAddToFavorites = () => {
        if (IsInFavorite) {
            removeFromFavorite(product.id);
            toast.error(`${product.title} Removed From Favorites`);
        } else {
            AddToFavorites(product);
            toast.success(`${product.title} added To Favorites`);
        }
    };

    return (
        <div className="details_item">
            <h1 className="name text-4xl font-bold">{product.title}</h1>
            <div className="stars flex">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaRegStarHalfStroke />
            </div>
            <p className="price">$ {product.price}</p>
            <h5>Availability: <span>{product.availabilityStatus}</span></h5>
            <h5>Brand: <span>{product.brand}</span></h5>
            <p className="des">{product.description}</p>
            <h5 className="stock">Hurry Up! Only :<span>{` ${product.stock} `}
                products left in stock.</span></h5>

            <button onClick={() => handleAddToCart()} className={`btn  ${IsInCart ? 'in-cart' : ''}`}>
                {IsInCart ? "Item in Cart" : "Add to cart"}<TbShoppingCart />
            </button>

            <div className="icons">
                <FavoriteIcon isFavorite={IsInFavorite} onToggle={handleAddToFavorites} />
                <span><FaShare /></span>
            </div>
        </div>
    )
}

export default ProductInfo