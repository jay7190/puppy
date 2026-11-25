import React from 'react';

export function PuppyCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-brown-100 shadow-soft animate-pulse flex flex-col">
      <div className="aspect-[4/3] bg-brown-100/60 relative"></div>
      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-3 bg-brown-100 rounded w-1/3"></div>
          <div className="h-6 bg-brown-200 rounded w-2/3"></div>
          <div className="h-3 bg-brown-100 rounded w-full"></div>
          <div className="h-3 bg-brown-100 rounded w-4/5"></div>
        </div>
        <div className="pt-3 border-t border-brown-50 flex justify-between items-center">
          <div className="h-5 bg-brown-200 rounded w-1/3"></div>
          <div className="h-8 bg-brown-200 rounded-full w-24"></div>
        </div>
      </div>
    </div>
  );
}

export function PuppyGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <PuppyCardSkeleton key={i} />
      ))}
    </div>
  );
}
