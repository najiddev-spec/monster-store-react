import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import MonsterGreen from "../../assets/monsterGreen.png";
import Monster from "../../assets/monster.png"; 

import "./ProductSwiper.css";

export default function ProductSwiper() {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      centeredSlides={true}
      slidesPerView={"auto"}
      spaceBetween={0}
      loop={true}
      grabCursor={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      className="productSwiper"
    >
      {[1, 2, 3, 4, 5].map((item) => (
        <SwiperSlide key={item}>
          <img src={Monster} alt="Monster Energy" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}