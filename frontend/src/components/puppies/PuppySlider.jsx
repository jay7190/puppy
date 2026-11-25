import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import PuppyCard from './PuppyCard';

export default function PuppySlider({ puppies, onEnquire }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!puppies || puppies.length === 0) return null;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1 >= puppies.length ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 < 0 ? puppies.length - 1 : prev - 1));
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  };

  return (
    <div 
      className="relative focus:outline-none" 
      tabIndex="0" 
      onKeyDown={handleKeyDown}
      aria-label="Featured puppies carousel. Use arrow keys to navigate."
    >
      {/* Slider Controls */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-brown-500 font-medium">
          Showing {currentIndex + 1} of {puppies.length} featured companions
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full border border-brown-200 bg-white hover:bg-cream-200 text-brown-800 shadow-sm transition-colors focus:ring-2 focus:ring-cta-500"
            aria-label="Previous puppy"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full border border-brown-200 bg-white hover:bg-cream-200 text-brown-800 shadow-sm transition-colors focus:ring-2 focus:ring-cta-500"
            aria-label="Next puppy"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Responsive Grid Slider */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {puppies.slice(currentIndex, currentIndex + 3).concat(
          puppies.slice(0, Math.max(0, currentIndex + 3 - puppies.length))
        ).map((puppy) => (
          <PuppyCard
            key={puppy.id}
            puppy={puppy}
            onEnquire={onEnquire}
          />
        ))}
      </div>
    </div>
  );
}
