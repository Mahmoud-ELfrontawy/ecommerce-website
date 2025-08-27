import Product from "./Product"
import './slideproduct.css'
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';

function SlideProduct({ data, title }) {

    let slidesPerView = 5;
    let loop = true;

    if (data.length <= slidesPerView) {
        slidesPerView = data.length; 
        loop = false; 
    }

    return (
        <div className="slide_products slide">
            <div className="container">
                <div className="top_slide">
                    <h2>{title}</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At, reprehenderit!</p>
                </div>

                <Swiper
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    loop={loop}
                    breakpoints={{
                        0: {
                            slidesPerView: 1, // موبايل = منتج واحد
                        },
                        576: {
                            slidesPerView: 2, // تابليت صغير = 2
                        },
                        768: {
                            slidesPerView: 3, // تابليت كبير
                        },
                        1024: {
                            slidesPerView: 4, // ديسكتوب عادي
                        },
                    }}
                    navigation={true}
                    modules={[Navigation, Autoplay]}
                    className="mySwiper"
                >
                    {data.map((item, index) => (
                        <SwiperSlide key={index}>
                            <Product item={item} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default SlideProduct;
