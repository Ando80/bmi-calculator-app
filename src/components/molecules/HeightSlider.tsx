import React, { useRef, useEffect, useState } from "react";

interface HeightSliderProps {
  value: number;
  onChange: (value: number) => void;
}

const HeightSlider: React.FC<HeightSliderProps> = ({ value, onChange }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const min = 90; 
  const max = 290;
  const itemWidth = 20;
  const marks = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const centerOffset = container.offsetWidth / 2;
    const scrollPosition = (value - min) * itemWidth - centerOffset;
    container.scrollLeft = scrollPosition;
    setDisplayValue(value);
  }, [value]);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const centerOffset = container.offsetWidth / 2;
    const scrollPosition = container.scrollLeft + centerOffset;
    const newValue = Math.round(scrollPosition / itemWidth) + min;
    if (newValue >= min && newValue <= max) {
      setDisplayValue(newValue);
      if (newValue !== value) {
        onChange(newValue);
      }
    }
  };

  const getMarksAroundValue = () => {
    const leftMarks = [displayValue - 20, displayValue - 10, displayValue - 5];
    const rightMarks = [displayValue + 5, displayValue + 10, displayValue + 20];
    return [...leftMarks, displayValue, ...rightMarks];
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <span className="block text-center text-sm font-medium text-gray-700 mb-4">
        Height (in cm)
      </span>
      <div className="relative">
        <div className="flex justify-between mb-4 px-2">
          {getMarksAroundValue().map((mark) => (
            <span key={mark} className="text-xs text-gray-400 font-medium">
              {mark}
            </span>
          ))}
        </div>

        <div className="text-center mb-6">
          <span className="text-5xl font-bold text-gray-800">{displayValue}</span>
        </div>

        <div className="relative h-16 overflow-hidden">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-500 z-10 transform -translate-x-1/2"></div>

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            onWheel={(e) => {
              e.preventDefault();
              const container = scrollContainerRef.current;
              if (container) {
                // Inverser signe
                container.scrollLeft -= e.deltaY;
              }
            }}
            className="flex gap-3 overflow-x-scroll scrollbar-hide h-full items-center touch-pan-x cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {marks.map((mark) => {
              const distance = Math.abs(mark - displayValue);
              const height = distance === 0 ? 48 : distance <= 2 ? 32 : 24;
              return (
                <div
                  key={mark}
                  className="flex-shrink-0 transition-all duration-200 bg-gray-300"
                  style={{ width: "2px", height: `${height}px` }}
                ></div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-between mt-3 px-2">
          {getMarksAroundValue().map((mark) => (
            <div key={mark} className="w-px h-2 bg-gray-300"></div>
          ))}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default HeightSlider;
