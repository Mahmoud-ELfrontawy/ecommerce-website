import PageTransition from "../../components/PageTransition";
import DataNotFound from "../cart/CartNotFound.json"
import Lottie from "lottie-react";

const CartNotFound = () => {
    return (
        <PageTransition>
        <div className="flex justify-center items-center">
            <Lottie className="w-150 h-180"
                animationData={DataNotFound}
                loop
                autoplay
            />
        </div>
        </PageTransition>
    );
};
export default CartNotFound