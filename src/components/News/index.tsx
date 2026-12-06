"use client";
import { useState, useEffect } from "react";
import { NewsItem } from "@/sanity/lib/types";
import NewsCard from "./NewsCard";
import NewsModal from "./NewsModal";
import FeaturedNews from "./FeaturedNews";
import { Navigation, Pagination, Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

// Swiper styles
import "swiper/swiper-bundle.min.css";

interface NewsSectionProps {
  newsItems: NewsItem[];
}

const NewsSection = ({ newsItems }: NewsSectionProps) => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (newsItems.length === 0) {
    return null;
  }

  // Separate featured news from regular news
  const featuredNewsItem = newsItems.find((item) => item.featured);
  const regularNewsItems = newsItems.filter((item) => !item.featured);

  return (
    <>
      <section
        id="news"
        className="relative overflow-hidden border-b-2 border-eva-text/[0.22] bg-eva-bg py-16 md:py-20 lg:py-28"
      >
        <div className="container">
          <div className="pb-8">
            <h6 className="mb-4 text-center font-sequel text-sm font-semibold uppercase tracking-wide text-eva-accent-700">
              Novedades
            </h6>
            <h2 className="mb-4 text-center font-sequel text-2xl font-bold !leading-tight text-eva-accent-2 sm:text-3xl md:text-[55px]">
              Noticias y Novedades
            </h2>
            <p className="text-center text-base tracking-wide text-eva-neutral-400">
              Enterate de las últimas novedades y eventos
            </p>
          </div>

          {/* Featured News */}
          {featuredNewsItem && (
            <div className="mt-12">
              <FeaturedNews
                news={featuredNewsItem}
                onOpenModal={() => setSelectedNews(featuredNewsItem)}
              />
            </div>
          )}

          {/* Regular News Carousel */}
          {isClient && regularNewsItems.length > 0 && (
            <div className="mt-12 w-full">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={32}
                slidesPerView={1}
                navigation={true}
                pagination={{ clickable: true }}
                loop={false}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 24,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 32,
                  },
                }}
                className="news-carousel pb-12"
              >
                {regularNewsItems.map((newsItem) => (
                  <SwiperSlide key={newsItem._id} className="h-auto">
                    <NewsCard
                      newsItem={newsItem}
                      onClick={() => setSelectedNews(newsItem)}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
        </div>
      </section>

      {selectedNews && (
        <NewsModal
          newsItem={selectedNews}
          onClose={() => setSelectedNews(null)}
        />
      )}
    </>
  );
};

export default NewsSection;
