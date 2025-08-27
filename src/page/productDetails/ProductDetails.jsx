import { useEffect, useState } from "react"
import { useParams } from "react-router"
import './productdetails.css'
import SlideProduct from "../../components/slideProducts/SlideProduct"
import ProductDetailsLoading from "./ProductDetailsLoading"
import ProductInfo from "./ProductInfo"
import ProductImages from "./ProductImages"
import PageTransition from "../../components/PageTransition"

function ProductDetails() {
    const { id } = useParams()

    const [product, Setproduct] = useState(null)
    const [loading, Setloading] = useState(true)

    const [relatedproducts, SetRelatedProducts] = useState([])
    const [loadingRelatedproducts, SetLoadingRelatedProducts] = useState(true)

    const [mainImage, setMainImage] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/${id}`)
                const data = await res.json()
                Setproduct(data)
                Setloading(false)
            } catch (error) {
                console.error("Failed to fetch product:", error)
            }
        }
        fetchProduct()
    }, [id])

    useEffect(() => {
        if (product && product.images && product.images.length > 0) {
            setMainImage(product.images[0]);
        }
    }, [product]);

    useEffect(() => {
        if (!product) return;
        fetch(`https://dummyjson.com/products/category/${product.category}`)
            .then((res) => res.json())
            .then((data) => {
                SetRelatedProducts(data.products)
            })
            .catch((error) => console.error(error))
            .finally(() => SetLoadingRelatedProducts(false))
    }, [product])

    if (!product || !product.images) {
        return <ProductDetailsLoading />;
    }

    if (!product) return <p>Product Not Found</p>

    return (
        <PageTransition key={id}>
            <div>
                {loading ? (
                    <ProductDetailsLoading />
                ) : (
                    <div className="item_details">
                        <div className="container flex justify-between items-center">
                            <ProductImages
                                product={product}
                                mainImage={mainImage}
                                setMainImage={setMainImage}
                            />
                            <ProductInfo product={product} />
                        </div>
                    </div>
                )}

                {loadingRelatedproducts ? (
                    <ProductDetailsLoading/>
                ) : (
                    <SlideProduct
                        key={product.category}
                        data={relatedproducts}
                        title={product.category.replace("-", " ")}
                    />
                )}
            </div>
        </PageTransition>
    )
}

export default ProductDetails
