import { useEffect, useState } from "react"
import { useParams } from "react-router"
import Product from "../../components/slideProducts/Product"
import ProductDetailsLoading from "../productDetails/ProductDetailsLoading"
import './CategoryPage.css'
import { v4 as uuidv4 } from 'uuid';
import PageTransition from "../../components/PageTransition"

function CategoryPage() {
    const { category } = useParams()

    const [categoryProducts, SetcategoryProducts] = useState({})
    const [loading, Setloading] = useState(true)

    useEffect(() => {
        Setloading(true)
        fetch(`https://dummyjson.com/products/category/${category}`)
            .then((res) => res.json())
            .then((data) => {
                SetcategoryProducts(data) 
            })
            .catch((error) => console.error(error))
            .finally(() => Setloading(false))
    }, [category])

    if (loading) {
        return <ProductDetailsLoading />
    }

    if (!categoryProducts.products || categoryProducts.products.length === 0) {
        return <h2>No products found</h2>
    }

    return (
        <PageTransition key={category}>
        <div key={uuidv4()}>
            <div className="category_products">
                <div className="container">
                    <div className="top_slide">
                        <h2>{category} : {categoryProducts.total}</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At, reprehenderit!</p>
                    </div>
                    <div className="products">
                        {categoryProducts.products.map((item, index) => (
                            <Product item={item} key={index} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
        </PageTransition>
    )
}

export default CategoryPage
