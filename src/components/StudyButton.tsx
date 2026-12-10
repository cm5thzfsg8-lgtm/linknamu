"use client";

import type { StudyItem } from "@/data/profile";
import GlossyCircle from "./GlossyCircle";

function recordClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // 페이지를 떠나도 전송되도록 sendBeacon 우선 사용
  if (navigator.sendBeacon?.("/api/click", body)) return;
  fetch("/api/click", { method: "POST", body, keepalive: true }).catch(() => {});
}

/** 과목 페이지의 학습지도 링크 버튼 (누르면 클릭 수 +1 후 새 탭으로 이동) */
export default function StudyButton({ subjectId, item }: { subjectId: string; item: StudyItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(`${subjectId}/${item.id}`)}
      className="group block w-[42%] max-w-44 outline-none"
    >
      <span className="block transition-transform duration-150 group-hover:scale-105 group-focus-visible:scale-105 group-active:scale-95">
        <GlossyCircle tone={item.tone} icon={item.icon} label={item.label} iconClass="text-7xl sm:text-8xl" />
      </span>
    </a>
  );
}
