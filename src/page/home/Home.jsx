import { useEffect, useState } from "react"
import HeroSlider from "../../components/HeroSlider"
import SlideProduct from "../../components/slideProducts/SlideProduct"
import './home.css'
import { v4 as uuidv4 } from 'uuid';
import ProductDetailsLoading from "../productDetails/ProductDetailsLoading";
import PageTransition from "../../components/PageTransition";


const categories = [
    "smartphones",
    "mobile-accessories",
    "laptops",
    "tablets",
    "sunglasses",
    "sports-accessories",
]

function Home() {

    const [products, Setproducts] = useState({})
    const [loading, Setloading] = useState(true)

    useEffect(() => {
        Promise.all(
            categories.map(category =>
                fetch(`https://dummyjson.com/products/category/${category}`)
                    .then(res => res.json())
                    .then(data => ({ [category]: data.products }))
            )
        )
            .then(results => {
                const productsData = Object.assign({}, ...results);
                Setproducts(productsData);
            })
            .catch(error => {
                console.error("Error", error);
            })
            .finally(() => {
                Setloading(false);
            });
    }, []);

    return (
        <PageTransition>
            <>
                <HeroSlider />

                {loading ? (
                    <ProductDetailsLoading />
                ) : (
                    categories.map((category) => (
                        <SlideProduct key={uuidv4()} data={products[category]} title={category.replace("-", " ")} />
                    ))
                )}
            </>
        </PageTransition>
    )
}

export default Home