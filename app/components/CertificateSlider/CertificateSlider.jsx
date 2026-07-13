"use client";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/images/Certificates/react.png",
  "/images/Certificates/git.png",
  "/images/Certificates/Linux.png",
  "/images/Certificates/Fairway.png",
  "/images/Certificates/Agb.png",

];

export default function CertificateSlider() {
  const [slidesPerView, setSlidesPerView] = useState(3);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const checkWidth = () => {
      const mobile = window.innerWidth < 768;
      setSlidesPerView((prev) => {
        const newVal = mobile ? 1 : 3;
        if (newVal !== prev) setCurrentSlide(0);
        return newVal;
      });
    };
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const slides = [];
  for (let i = 0; i < images.length; i += slidesPerView) {
    slides.push(images.slice(i, i + slidesPerView));
  }

  const totalSlides = slides.length;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const PADDING_PERCENT = 2;
  const availableWidth = 100 - PADDING_PERCENT * 2;
  const progressWidth = availableWidth / totalSlides;
  const progressLeft = PADDING_PERCENT + currentSlide * progressWidth;

  return (
    <div className="w-full mx-auto">
      <div className="overflow-hidden relative">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slideImages, slideIndex) => (
            <div
              key={slideIndex}
              className="w-full flex-shrink-0 flex justify-center items-center gap-2 tablet:gap-8"
            >
              {slideImages.map((src, imgIndex) => {
                const globalIndex = slideIndex * slidesPerView + imgIndex + 1;
                return (
                <motion.div
                  key={imgIndex}
                  className={`p-2 ${slidesPerView === 3 ? "w-1/3" : "w-full"}`}
                  initial={{ opacity: 0, scale: 1.1 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={src}
                      alt={`Certificate ${globalIndex}`}
                      fill
                      quality={100}
                      className="object-cover rounded-lg"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-end w-2/3 tablet:w-1/2 mt-8 float-right">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`p-2 rounded-full transition-colors ${
            currentSlide === 0 ? "opacity-40" : "hover:bg-gray-200 dark:hover:bg-gray-700"
          }`}
          aria-label="Previous Slide"
        >
          <IoIosArrowBack className="text-purple-600 dark:text-purple-400" />
        </button>

        <div className="flex-grow mx-2">
          <div className="bg-purple-600 dark:bg-purple-400 h-2.5 relative rounded-full">
            <div
              className="bg-gray-300 dark:bg-gray-600 h-1 rounded-full absolute top-1/2 -translate-y-1/2"
              style={{
                width: `${progressWidth}%`,
                left: `${progressLeft}%`,
                transition: "left 0.5s ease-in-out",
              }}
            />
          </div>
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className={`p-2 rounded-full transition-colors ${
            currentSlide === totalSlides - 1
              ? "opacity-40"
              : "hover:bg-gray-200 dark:hover:bg-gray-700"
          }`}
          aria-label="Next Slide"
        >
          <IoIosArrowForward className="text-purple-600 dark:text-purple-400" />
        </button>
      </div>
    </div>
  );
}
