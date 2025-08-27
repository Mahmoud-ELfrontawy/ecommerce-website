import { useEffect, useState } from "react"
import { CartContext } from "./CartContext";

function CartProvider({ children }) {

    // ================= Favorites =================
    const [Favorites, SetFavorites] = useState(() => {
        const savedFav = localStorage.getItem("favoritesItems");
        return savedFav ? JSON.parse(savedFav) : [];
    });

    const AddToFavorites = (item) => {
        SetFavorites((prev) => {
            if (prev.some((i) => i.id === item.id)) return prev; 
            return [...prev, item];
        });
    };

    const removeFromFavorite = (id) => {
        SetFavorites((prev) => prev.filter((i) => i.id !== id));
    };

    useEffect(() => {
        localStorage.setItem("favoritesItems", JSON.stringify(Favorites));
    }, [Favorites]);


    // ================= Cart =================
    const [CartItems, SetCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const addToCart = (item) => {
        SetCartItems((prev) => {
            
            const exist = prev.find((i) => i.id === item.id);
            if (exist) {
                return prev.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        SetCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const increaseQuantity = (id) => {
        SetCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const decraseQuantity = (id) => {
        SetCartItems((prev) =>
            prev.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(CartItems));
    }, [CartItems]);


    // ================= Provider =================
    return (
        <CartContext.Provider
            value={{
                CartItems,
                addToCart,
                increaseQuantity,
                decraseQuantity,
                removeFromCart,
                Favorites,
                AddToFavorites,
                removeFromFavorite,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;
