import Swiper from "swiper";
import "swiper/css";
import { type SwiperOptions } from "swiper/types";
import { Autoplay, EffectCoverflow } from "swiper/modules";

const options: SwiperOptions = {
  modules: [Autoplay, EffectCoverflow],
  autoplay: {
    delay: 1500,
  },
  speed: 1000,
  loop: true,
  width: 533,
  height: 311,
  centeredSlides: true,

  slidesPerView: 1.5,

  effect: "coverflow",
  coverflowEffect: {
    depth: 500,
    slideShadows: false,

    rotate: 0,
  },
};

new Swiper(".swiper", options);
