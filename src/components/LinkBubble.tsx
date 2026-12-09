"use client";

import type { StudyLink } from "@/data/profile";

type Props = {
  link: StudyLink;
  /** 마인드맵 영역 안에서의 중심 좌표 (%) */
  x: number;
  y: number;
};

function recordClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // 페이지를 떠나도 전송되도록 sendBeacon 우선 사용
  if (navigator.sendBeacon?.("/api/click", body)) return;
  fetch("/api/click", { method: "POST", body, keepalive: true }).catch(() => {});
}

export default function LinkBubble({ link, x, y }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      style={{ left: `${x}%`, top: `${y}%`, color: link.color, borderColor: link.color }}
      className="absolute flex aspect-square w-[23%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] bg-white p-1 text-center text-base font-bold leading-tight shadow-sm transition-transform duration-150 hover:scale-105 focus-visible:scale-105 focus-visible:outline-4 focus-visible:outline-offset-2 active:scale-95 sm:text-lg"
    >
      <span className="break-keep">{link.label}</span>
    </a>
  );
}
