import { useEffect, useState } from "react";
import { useLocation } from "react-router"
import PageTransition from "../components/PageTransition";
import ProductDetailsLoading from "./productDetails/ProductDetailsLoading";
import { v4 as uuidv4 } from 'uuid';
import Product from "../components/slideProducts/Product";
import CartNotFound from "./cart/CartNotFound";

function SearchResults() {
    const query = new URLSearchParams(useLocation().search).get("query");

    const [results, Setresults] = useState([]);
    const [loading, setloading] = useState(true);

    useEffect(() => {
        const fetchresults = async () => {
            try {
                const res = await fetch(
                    `https://dummyjson.com/products/search?q=${query}`
                );
                const data = await res.json();
                Setresults(data.products || []);
            } catch (error) {
                console.error(error);
            } finally {
                setloading(false);
            }
        };
        if (query) fetchresults();
    }, [query]);


    if (loading) {
        return <ProductDetailsLoading />;
    }

    return (
        <PageTransition key={query}>
            <div key={uuidv4()}>
                <div className="category_products">
                    <div className="container">

                        {results.length > 0 && (
                            <div className="top_slide">
                                <h2>Results For : {query}</h2>
                            </div>
                        )}

                        {results.length === 0 ? (
                            <CartNotFound />
                        ) : (
                            <div className="products">
                                {results.map((item) => (
                                    <Product item={item} key={item.id} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}

export default SearchResults;