import { Item } from "./data";
import { Swiper, SwiperSlide } from "swiper/react";
import type { SwiperRef } from "swiper/react";
import { FreeMode, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useEffect, useRef, useState } from "react";

export const Slider = ({ currentItem }: { currentItem: Item }) => {
  const sliderRef = useRef<SwiperRef | null>(null);

  const handlePrevSlide = () => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  };

  const handleNextSlide = () => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  };

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideTo(0);
  }, [currentItem]);

  return (
    <div className="slider">
      <button
        onClick={handlePrevSlide}
        className={`slider-prev ${isBeginning ? "hidden" : ""}`}
      >
        <svg
          width="8"
          height="12"
          viewBox="0 0 8 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.41418 0.707092L1.41419 5.70709L6.41418 10.7071"
            stroke="#3877EE"
            strokeWidth="2"
          />
        </svg>
      </button>

      <Swiper
        ref={sliderRef}
        slidesPerView="auto"
        spaceBetween={80}
        pagination={{
          el: ".custom-pagination",
          clickable: true,
        }}
        breakpoints={{
          320: { spaceBetween: 25 },
        }}
        freeMode={true}
        modules={[FreeMode, Navigation, Pagination]}
        onSlideChange={(swipe) => {
          setIsBeginning(swipe.isBeginning);
          setIsEnd(swipe.isEnd);
        }}
        onReachBeginning={() => setIsBeginning(true)}
        onReachEnd={() => setIsEnd(true)}
      >
        {currentItem.events.map((item) => {
          for (const [year, event] of Object.entries(item)) {
            return (
              <SwiperSlide className="slide">
                <p className="slide-year">{year}</p>
                <p className="slide-text">{event}</p>
              </SwiperSlide>
            );
          }
        })}
      </Swiper>
      <button
        onClick={handleNextSlide}
        className={`slider-next ${isEnd ? "hidden" : ""}`}
      >
        <svg
          width="8"
          height="12"
          viewBox="0 0 8 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.707093 0.707092L5.70709 5.70709L0.707093 10.7071"
            stroke="#3877EE"
            strokeWidth="2"
          />
        </svg>
      </button>
    </div>
  );
};
