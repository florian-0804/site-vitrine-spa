import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, A11y } from "swiper/modules";
import { FaStar } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

import siteConfig from "../config/site.config";

function Stars({ rating }) {
  if (!rating) return null;
  return (
    <div className="flex justify-center gap-1 mb-4 text-amber-400" role="img" aria-label={`Note : ${rating} sur 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <FaStar key={i} aria-hidden="true" className={i < rating ? "" : "text-gray-300"} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { testimonials } = siteConfig;
  if (!testimonials?.items?.length) return null;

  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section id="testimonials" className="scroll-mt-24 py-20 px-6">
      <h2>{testimonials.title}</h2>

      <Swiper
        modules={[Pagination, Autoplay, A11y]}
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{ 1024: { slidesPerView: Math.min(3, testimonials.items.length) } }}
        pagination={{ clickable: true }}
        autoplay={
          testimonials.items.length > 1 && !reduceMotion ? { delay: 5000, disableOnInteraction: false } : false
        }
        className="mt-12 w-full max-w-6xl !pb-12"
        style={{ "--swiper-theme-color": "var(--brand)" }}
      >
        {testimonials.items.map((testimonial) => (
          <SwiperSlide key={testimonial.id} className="!h-auto">
            <figure className="surface h-full bg-white p-8 rounded-2xl shadow-md text-center flex flex-col">
              <Stars rating={testimonial.rating} />
              <blockquote className="italic text-gray-700 flex-1">“{testimonial.text}”</blockquote>
              <figcaption className="mt-6">
                <span className="block font-bold">{testimonial.name}</span>
                <span className="text-sm text-gray-500">{testimonial.role}</span>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
