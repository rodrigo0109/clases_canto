"use client";

import { Video } from "@/sanity/lib/types";
import VideoCard from "./VideoCard";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

// Swiper styles
import "swiper/swiper-bundle.min.css";

interface VideosSectionProps {
  videos: Video[];
  eyebrow?: string;
  heading?: string;
}

const VideosSection = ({
  videos,
  eyebrow = "01 — Videos",
  heading = "Mirá mis videos",
}: VideosSectionProps) => {
  if (videos.length === 0) return null;

  return (
    <section
      id="videos"
      className="border-b-2 border-eva-text/[0.22] bg-eva-bg py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <div className="pb-8">
          <h6 className="mb-4 font-sequel text-sm font-semibold uppercase tracking-wide text-eva-accent-700">
            {eyebrow}
          </h6>
          <h2 className="m-0 font-sequel text-2xl font-bold !leading-tight text-eva-accent-2 sm:text-3xl md:text-[55px]">
            {heading}
          </h2>
        </div>

        {videos.length === 1 ? (
          <div className="flex justify-center">
            <div className="w-full max-w-[280px]">
              <VideoCard video={videos[0]} />
            </div>
          </div>
        ) : (
          <Swiper
            className="videos-carousel pb-12"
            modules={[Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1.2}
            centeredSlides
            centeredSlidesBounds
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              // Desktop ("lg", 992px+): show up to 3 cards with no swipe
              // needed; only becomes a carousel once there are more than 3.
              992: {
                slidesPerView: Math.min(videos.length, 3),
                spaceBetween: 32,
                centeredSlides: false,
              },
            }}
          >
            {videos.map((video) => (
              <SwiperSlide key={video._id} className="h-auto">
                <VideoCard video={video} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default VideosSection;
