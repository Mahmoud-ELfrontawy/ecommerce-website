import PageTransition from "../../components/PageTransition"
import notFavoritesProductsData from "./Not Favorites Products.json";
import Lottie from "lottie-react";


function NotFavoritesProducts() {
    return (
        <div>
            <PageTransition>
        <div className="flex justify-center items-center">
            <Lottie className="w-150 h-180"
                animationData={notFavoritesProductsData}
                loop
                autoplay
            />
        </div>
        </PageTransition>
        </div>
    )
}

export default NotFavoritesProducts