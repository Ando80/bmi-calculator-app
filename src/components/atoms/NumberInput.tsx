import React, { useRef, useEffect } from 'react';
import { Add, Remove } from '@mui/icons-material';

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
  type?: 'scroll' | 'buttons';
}

const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onChange,
  min = 30,
  max = 200,
  label,
  type = 'buttons',
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (type === 'scroll' && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const itemWidth = 60; 
      const centerOffset = container.offsetWidth / 2;
      const scrollPosition = (value - min) * itemWidth - centerOffset;
      container.scrollLeft = scrollPosition;
    }
  }, [value, type, min]);

  const handleScroll = () => {
    if (scrollContainerRef.current && type === 'scroll') {
      const container = scrollContainerRef.current;
      const itemWidth = 60;
      const centerOffset = container.offsetWidth / 2;
      const scrollPosition = container.scrollLeft + centerOffset;
      const newValue = Math.round(scrollPosition / itemWidth) + min;
      if (newValue >= min && newValue <= max && newValue !== value) {
        onChange(newValue);
      }
    }
  };

  if (type === 'scroll') {
    const numbers = Array.from({ length: max - min + 1 }, (_, i) => min + i);

    return (
      <div className="flex flex-col items-center bg-white rounded-2xl p-4 shadow-sm">
        <span className="text-sm font-medium text-gray-700 mb-3">{label}</span>
        <div className="relative w-full h-20 overflow-hidden">
          <div className="absolute left-1/2 top-0 transform -translate-x-1/2 z-10">
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-6 border-l-transparent border-r-transparent border-t-gray-800"></div>
          </div>

          {/* scroll*/}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            onWheel={(e) => {
              e.preventDefault();
              const container = scrollContainerRef.current;
              if (container) {
                container.scrollLeft += e.deltaY; 
              }
            }}
            className="flex gap-2 overflow-x-scroll scrollbar-hide h-full items-center py-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {numbers.map((num) => {
              const isActive = num === value;
              return (
                <div
                  key={num}
                  className={`flex-shrink-0 w-12 h-10 flex items-center justify-center transition-all duration-200 ${
                    isActive ? 'text-2xl font-bold text-gray-800' : 'text-base text-gray-400'
                  }`}
                >
                  {num}
                </div>
              );
            })}
          </div>
        </div>
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    );
  }

  const increment = () => {
    if (value < max) onChange(value + 1);
  };
  const decrement = () => {
    if (value > min) onChange(value - 1);
  };

  return (
    <div className="flex flex-col items-center bg-white rounded-2xl p-4 shadow-sm">
      <span className="text-sm font-medium text-gray-700 mb-3">{label}</span>
      <div className="flex items-center gap-3">
        <button
          onClick={decrement}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors border border-gray-300"
        >
          <Remove className="text-gray-600" />
        </button>
        <div className="flex items-baseline gap-1 min-w-[60px] justify-center">
          <span className="text-4xl font-bold text-gray-800">{value}</span>
        </div>
        <button
          onClick={increment}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors border border-gray-300"
        >
          <Add className="text-gray-600" />
        </button>
      </div>
    </div>
  );
};

export default NumberInput;
