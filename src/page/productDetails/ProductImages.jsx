
function ProductImages({product , mainImage , setMainImage}) {
    return (
        <div className="imgs_item">
            <div id="big_img" className="big_img">
                <img src={mainImage} alt={product.title} />
            </div>

            <div className="small_img flex justify-between cursor-pointer">
                {product?.images?.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={product.title}
                        onClick={() => setMainImage(img)}
                    />
                ))}
            </div>
        </div>
    )
}

export default ProductImages