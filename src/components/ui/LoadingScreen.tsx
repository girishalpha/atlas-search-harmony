"use client";

import React from 'react';
import Lottie from 'lottie-react';
import searchAnimation from '@/animations/search-animation.json';

const quotes = [
  "Discovering patterns in the chaos of data...",
  "Connecting the dots in your digital universe...",
  "Transforming data into insights...",
  "Finding needles in the digital haystack...",
  "Unveiling the stories hidden in your data...",
];

export function LoadingScreen() {
  const [quote, setQuote] = React.useState('');

  React.useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
      <div className="w-64 h-64 mb-8">
        <Lottie
          animationData={searchAnimation}
          loop={true}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      <div className="text-center">
        <p className="text-xl font-medium text-gray-700 animate-pulse">{quote}</p>
      </div>
    </div>
  );
} 