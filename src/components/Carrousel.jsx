import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Carrousel({
  items = [],
  renderItem,
  autoplay = true,
  className = "h-[420px] md:h-[500px] lg:h-[550px]",
}) {
  const swiperRef = useRef(null);

  if (items.length === 0) return null;

  return (
    <div
      className="w-full flex justify-center"
      onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
      onMouseLeave={() => swiperRef.current?.autoplay?.start()}
    >
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        modules={[Navigation, Pagination, Autoplay, A11y]}
        spaceBetween={30}
        slidesPerView={1}
        loop={items.length > 1}
        navigation
        pagination={{ clickable: true }}
        autoplay={autoplay && !prefersReducedMotion() ? { delay: 6000 } : false}
        a11y={{
          prevSlideMessage: "Image précédente",
          nextSlideMessage: "Image suivante",
          paginationBulletMessage: "Aller à l'image {{index}}",
        }}
        className={`w-full max-w-5xl ${className}`}
        style={{ "--swiper-theme-color": "var(--brand)" }}
      >
        {items.map((item, index) => (
          <SwiperSlide key={item.id}>{renderItem(item, index)}</SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
