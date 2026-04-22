import React, { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState("Initializing...");

  useEffect(() => {
    const texts = [
      "Initializing...",
      "Loading vehicles...",
      "Preparing your experience...",
      "Almost ready...",
    ];
    let i = 0;
    const textInterval = setInterval(() => {
      i++;
      if (i < texts.length) setText(texts[i]);
    }, 700);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => {
      clearInterval(textInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-[#060810] flex flex-col items-center justify-center z-50">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00e5c3] rounded-full opacity-5 blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7b5cfa] rounded-full opacity-5 blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00e5c3] to-[#7b5cfa] flex items-center justify-center shadow-2xl shadow-[#00e5c3]/30 animate-bounce">
            <span className="text-3xl">🚗</span>
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">
              Drive<span className="text-[#00e5c3]">Easy</span>
            </h1>
            <p className="text-[#5a6480] text-sm">Premium Car Rental</p>
          </div>
        </div>

        {/* Road animation */}
        <div className="w-64 h-16 relative mb-8 overflow-hidden">
          <div className="absolute inset-0 bg-[#0d1117] rounded-lg border border-[#131922]" />
          {/* Road lines */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#131922]" />
          <div className="absolute top-1/2 -translate-y-1/2 flex gap-4 animate-[slide_1s_linear_infinite]">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="w-8 h-1 bg-[#00e5c3] rounded opacity-60 flex-shrink-0"
              />
            ))}
          </div>
          {/* Car */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl">
            🚙
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-64 mb-4">
          <div className="flex justify-between text-xs text-[#5a6480] mb-2">
            <span>{text}</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-1 bg-[#131922] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#00e5c3] to-[#7b5cfa] rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide {
          from { transform: translateX(0); }
          to { transform: translateX(-48px); }
        }
      `}</style>
    </div>
  );
}
