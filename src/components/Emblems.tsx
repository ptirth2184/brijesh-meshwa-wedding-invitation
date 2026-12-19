"use client";

import React from "react";

export function LotusDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-[#b89246] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#b89246]/70" />
      <svg
        width="28"
        height="18"
        viewBox="0 0 28 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.05"
      >
        <path d="M14 2C16.2 5.2 16.5 9.2 14 13.5C11.5 9.2 11.8 5.2 14 2Z" />
        <path d="M14 13.5C17.2 10.6 20.4 7.8 22.8 7.5C22.2 10.8 19.2 13.6 14 13.5Z" />
        <path d="M14 13.5C10.8 10.6 7.6 7.8 5.2 7.5C5.8 10.8 8.8 13.6 14 13.5Z" />
        <path d="M3 14.5C7 14.5 10.2 15.8 14 16.2C17.8 15.8 21 14.5 25 14.5" strokeOpacity="0.65" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#b89246]/70" />
    </div>
  );
}

export function SmallHeartFlourish({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-2.5 text-[#b89246] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-10 bg-[#b89246]/45" />
      <svg
        width="11"
        height="10"
        viewBox="0 0 12 11"
        fill="#c96278"
        fillOpacity="0.85"
      >
        <path d="M6 10.2C6 10.2 1 6.7 1 3.3C1 1.7 2.2 0.6 3.6 0.6C4.6 0.6 5.5 1.2 6 2C6.5 1.2 7.4 0.6 8.4 0.6C9.8 0.6 11 1.7 11 3.3C11 6.7 6 10.2 6 10.2Z" />
      </svg>
      <span className="h-px w-10 bg-[#b89246]/45" />
    </div>
  );
}

export function MughalArchTop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 72"
      fill="none"
      className={`w-full max-w-[640px] h-auto text-[#b89246] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 68C58 68 86 58 118 46C150 34 182 32 214 30C246 28 272 20 296 10C308 5 314 3 320 3C326 3 332 5 344 10C368 20 394 28 426 30C458 32 490 34 522 46C554 58 582 68 632 68"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M36 68C80 68 104 59 132 49C162 39 192 37 222 35C250 33 274 26 298 17C308 13 315 11 320 11C325 11 332 13 342 17C366 26 390 33 418 35C448 37 478 39 508 49C536 59 560 68 604 68"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.4"
      />
      <circle cx="320" cy="7" r="2.2" fill="currentColor" fillOpacity="0.75" />
    </svg>
  );
}

export function KalashTinyMark({ className = "" }: { className?: string }) {
  return (
    <svg
      width="22"
      height="24"
      viewBox="0 0 24 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3C13.6 4.8 14.5 6.4 14.5 8C14.5 9.4 13.4 10.5 12 10.5C10.6 10.5 9.5 9.4 9.5 8C9.5 6.4 10.4 4.8 12 3Z" />
      <path d="M9.5 9.2C7.4 8.2 5.4 8 4 8.7C5.4 10.1 7.2 10.8 9.2 10.9" />
      <path d="M14.5 9.2C16.6 8.2 18.6 8 20 8.7C18.6 10.1 16.8 10.8 14.8 10.9" />
      <path d="M8.5 11H15.5L14.8 13.2H9.2L8.5 11Z" />
      <path d="M9.2 13.2C6.8 14.4 6.2 17.4 7.2 20.1C8 22.1 9.8 23.2 12 23.2C14.2 23.2 16 22.1 16.8 20.1C17.8 17.4 17.2 14.4 14.8 13.2" />
      <path d="M8.6 18C10.2 19 13.8 19 15.4 18" strokeOpacity="0.6" />
    </svg>
  );
}
