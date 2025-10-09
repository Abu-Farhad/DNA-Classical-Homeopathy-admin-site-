import React from "react";

export default function Loading() {
  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-gray-200 overflow-hidden z-50">
      <div className="h-full w-1/3 bg-purple-700 animate-[lineMove_1s_ease-in-out_infinite]" />
      <style>
        {`
          @keyframes lineMove {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
        `}
      </style>
    </div>
  );
}
