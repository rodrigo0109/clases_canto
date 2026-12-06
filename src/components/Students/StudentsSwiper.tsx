"use client";
import { Pagination, Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Testimonial } from "@/sanity/lib/types";

// Swiper styles
import "swiper/swiper-bundle.min.css";

interface StudentsSwiperProps {
  testimonials: Testimonial[];
}

const StudentsSwiper = ({ testimonials }: StudentsSwiperProps) => {
  if (!testimonials.length) return null;

  return (
    <div className="eva-testimonials-swiper w-full">
      <Swiper
        className="h-[260px] w-full"
        modules={[Pagination, Autoplay]}
        spaceBetween={24}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 7000 }}
        loop={testimonials.length > 1}
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial._id}>
            <figure className="m-0 flex h-full flex-col justify-between gap-5">
              <blockquote className="m-0 max-w-[30ch] text-xl font-semibold leading-snug text-eva-text sm:text-2xl">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="m-0 flex items-center gap-3 text-sm text-eva-text">
                <span className="h-[2px] w-6 bg-eva-accent" />
                {testimonial.studentName}
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .eva-testimonials-swiper .swiper-pagination {
          position: static;
          margin-top: 24px;
          display: flex;
          justify-content: flex-start;
          gap: 6px;
        }
        .eva-testimonials-swiper .swiper-pagination-bullet {
          width: 32px;
          height: 4px;
          border-radius: 0;
          background: #cbb9b0;
          opacity: 1;
        }
        .eva-testimonials-swiper .swiper-pagination-bullet-active {
          background: #ff5a14;
        }
      `}</style>
    </div>
  );
};

export default StudentsSwiper;
