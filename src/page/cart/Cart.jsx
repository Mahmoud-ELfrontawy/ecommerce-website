import { useContext } from "react"
import { CartContext } from "../../components/Context/CartContext"
import { FaTrashAlt } from "react-icons/fa";
import CartNotFound from "./CartNotFound"
import './cart.css'
import { v4 as uuidv4 } from 'uuid';
import PageTransition from "../../components/PageTransition";
import toast from "react-hot-toast";

function Cart() {
    const { CartItems, increaseQuantity, decraseQuantity, removeFromCart } = useContext(CartContext)

    const total = CartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)

    if (CartItems.length === 0) {
        return <CartNotFound />
    }

    const handlePlaceOrder = () => {
        toast.success("Order placed successfully!", {
            duration: 3000, 
            position: "bottom-right",
            style: {
                background: "#4BB543",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "16px",
                borderRadius: "8px",
            },
        });

        CartItems.forEach(item => removeFromCart(item.id));
    };


    return (
        <PageTransition>
            <div className="checkout">
                <div className="orderSummary">
                    <h1 className="text-3xl font-bold">Order Summary</h1>
                    <div className="items">
                        {CartItems.map((item) => (
                            <div className="item_cart" key={uuidv4()}>
                                <div className="image_name">
                                    <div className="image-item">
                                        <img src={item.images?.[0] || "/placeholder.png"} alt={item.title} />
                                    </div>
                                    <div className="content">
                                        <h4>{item.title}</h4>
                                        <p className="price_item">${item.price.toFixed(2)}</p>
                                        <div className="quantity_control">
                                            <button onClick={() => decraseQuantity(item.id)}>-</button>
                                            <span className="quantity">{item.quantity}</span>
                                            <button onClick={() => increaseQuantity(item.id)}>+</button>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="delete_item"
                                >
                                    <FaTrashAlt />
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="bottom_summary">
                        <div className="shop_table">
                            <p>Total:</p>
                            <span className="total_checkout">${total.toFixed(2)}</span>
                        </div>
                        <div className="button_div">
                            <button type="submit" onClick={handlePlaceOrder}>Place Order</button>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    )
}


export default Cart
