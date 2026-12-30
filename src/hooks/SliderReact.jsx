// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import {Autoplay, Pagination, Navigation } from 'swiper/modules';
import './style.css';

export default function App({ IMG, className = "", longSwipesRatio = 0.5 }) {
 
   return (
    <>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        longSwipesRatio={longSwipesRatio}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className={`mySwiper rounded-3xl mx-8 ${className}`}
        
      >
       {IMG.map(function(i, index) {
          return (
            <SwiperSlide key={`${i.src}-${index}`}>
              <img
                className="m-auto h-[300px] lg:h-[550px] object-contain"
                src={i.src}
                alt={i.alt || `Product photo ${index + 1}`}
                loading="lazy"
                draggable={false}
              />
            </SwiperSlide>
          );
        })}      
      </Swiper>
    </>
  );
}
