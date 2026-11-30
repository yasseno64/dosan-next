// components/ProjectHoverImage.tsx
"use client";

import { useEffect, useRef } from "react";

export default function ProjectHoverImage({ image }: { image: string }) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    const row = img?.parentElement;
    if (!img || !row) return;

    const WIDTH = 290;
    const GAP = 50;

    const onMove = (e: MouseEvent) => {
      const rect = row.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const noRoomOnRight = window.innerWidth - e.clientX < WIDTH + GAP + 20;
      const left = noRoomOnRight ? x - WIDTH - GAP : x + GAP;

      img.style.left = `${left}px`;
      img.style.top = `${y}px`;
      img.style.opacity = "1";
    };
    const onLeave = () => {
      img.style.opacity = "0";
    };

    row.addEventListener("mousemove", onMove);
    row.addEventListener("mouseleave", onLeave);
    return () => {
      row.removeEventListener("mousemove", onMove);
      row.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <img
      ref={ref}
      src={image}
      alt=""
      className="pointer-events-none absolute z-50 hidden h-[220px] w-[290px] -translate-y-1/2 rounded-[10px] object-cover opacity-0 shadow-2xl transition-opacity duration-150 md:block"
    />
  );
}