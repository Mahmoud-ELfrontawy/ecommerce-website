
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
// import required modules
import { Pagination, Autoplay } from 'swiper/modules';
import { Link } from 'react-router';

import slide1 from "../Ecommerce img/img/banner_Hero1.jpg"
import slide2 from "../Ecommerce img/img/banner_Hero2.jpg"
import slide3 from "../Ecommerce img/img/banner_Hero3.jpg"

function HeroSlider() {
    return (
        <>
            <div className="hero">
                <div className="container">
                    <Swiper
                        loop={true}
                        spaceBetween={30}
                        centeredSlides={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        navigation={true}
                        modules={[Autoplay, Pagination]}
                        className="mySwiper"
                    >
                        <SwiperSlide>
                            <div className="content">
                                <h4>Introducing the new</h4>
                                <h3>Microsoft Xbox <br /> 360 Controller</h3>
                                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                                <Link to="/" className='btn'>Shop Now</Link>
                            </div>
                            <img src={slide1} alt="Slider hero 1" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="content">
                                <h4>Introducing the new</h4>
                                <h3>Microsoft Xbox <br /> 360 Controller</h3>
                                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                                <Link to="/" className='btn'>Shop Now</Link>
                            </div>
                            <img src={slide2} alt="Slider hero 2" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="content">
                                <h4>Introducing the new</h4>
                                <h3>Microsoft Xbox <br /> 360 Controller</h3>
                                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                                <Link to="/" className='btn'>Shop Now</Link>
                            </div>
                            <img src={slide3} alt="Slider hero 3" />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </>
    )
}

export default HeroSlider