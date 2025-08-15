import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import shop from '../../assets/shop.avif';
import cosmetics from '../../assets/cosmetics-shopping.webp';

function Carousel() {
  const settings = {
    className: "",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 500,
    
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
          <img src={shop} alt="Shopping" height={'500px'} width={'100%'} style={{ objectFit: 'cover',objectPosition:"center" }} />
        </div>
        <div>
          <img src={cosmetics} alt="Cosmetics Shopping" height={'500px'} width={'100%'} style={{ objectFit: 'cover',objectPosition:"center" }} />
        </div>
        
      </Slider>
    </div>
  );
}

export default Carousel;
