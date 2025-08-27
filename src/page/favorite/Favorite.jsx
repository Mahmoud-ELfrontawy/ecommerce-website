import { useContext, useEffect, useState } from "react";
import PageTransition from "../../components/PageTransition";
import { CartContext } from "../../components/Context/CartContext";
import NotFavoritesProducts from "./NotFavoritesProducts";
import Product from "../../components/slideProducts/Product";
import ProductDetailsLoading from "../productDetails/ProductDetailsLoading";

function Favorite() {
    const { Favorites } = useContext(CartContext);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 800); 
    }, []);

    if (loading) {
        return <ProductDetailsLoading />;
    }

    if (Favorites.length === 0) {
        return (
            <PageTransition>
                <NotFavoritesProducts />
            </PageTransition>
        );
    }
    return (
        <PageTransition>
            <div className="category_products FavoritesPage">
                <div className="container">
                    <div className="top_slide">
                        <h2>Your Favorites</h2>
                    </div>
                    <div className="products">
                        {Favorites.map((item) => (
                            <Product item={item} key={item.id} />
                        ))}
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}

export default Favorite;
