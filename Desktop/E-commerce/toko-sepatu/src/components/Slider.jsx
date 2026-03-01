import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sliderData = [
  {
    id: 1,
    image: "/assets/images/sliders/slider1.jpg",
  },
  {
    id: 2,
    image: "/assets/images/sliders/slider2.jpg",
  },
  {
    id: 3,
    image: "/assets/images/sliders/slider3.jpg",
  },
];

export default function Slider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % sliderData.length);
  const prev = () => setCurrent((prev) => (prev - 1 + sliderData.length) % sliderData.length);

  return (
    <div className="relative w-full h-96 overflow-hidden">
      {/* Slides */}
      {sliderData.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex justify-center items-center w-full h-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-[70rem] w-[70rem] max-w-full max-h-full shadow-lg object-cover bg-white bg-opacity-60"
              />
          </div>
          <div className="absolute bottom-10 left-10 text-white">
            <h2 className="text-4xl font-bold">{slide.title}</h2>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {sliderData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === current ? "bg-white w-8" : "bg-white bg-opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}