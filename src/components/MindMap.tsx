import Image from "next/image";
import Link from "next/link";
import type { Profile } from "@/data/profile";
import GlossyCircle from "./GlossyCircle";

const CENTER = 50; // %
const ORBIT = 38; // 중심에서 과목 버튼 중심까지 거리 (%)
const PROFILE_RADIUS = 21; // 돼지 원 반지름 (%)
const BUBBLE_RADIUS = 12; // 과목 버튼 반지름 (%) — 아래 w-[24%]와 맞출 것

/** 와이어프레임 배치: 국어 왼쪽 위, 수학 왼쪽 아래, 통합교과 오른쪽 아래 (각도, 수학 좌표계) */
const PRESET_ANGLES: Record<number, number[]> = { 3: [140, 215, 330] };

/** 과목 버튼 방향. 돼지 아래(270°)는 비워 둠 */
function layout(count: number) {
  const angles =
    PRESET_ANGLES[count] ??
    Array.from({ length: count }, (_, i) => 290 + ((360 - 40) / count) * (i + 0.5));
  return angles.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return { cos: Math.cos(rad), sin: Math.sin(rad) };
  });
}

export default function MindMap({ profile }: { profile: Profile }) {
  const positions = layout(profile.subjects.length);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* 연결선 (점선) */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        {positions.map(({ cos, sin }, i) => (
          <line
            key={profile.subjects[i].id}
            x1={CENTER + cos * PROFILE_RADIUS}
            y1={CENTER - sin * PROFILE_RADIUS}
            x2={CENTER + cos * (ORBIT - BUBBLE_RADIUS)}
            y2={CENTER - sin * (ORBIT - BUBBLE_RADIUS)}
            stroke="#c9a07c"
            strokeWidth={1.6}
            strokeDasharray="0.1 3.2"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* 돼지쌤 */}
      <div className="absolute left-1/2 top-1/2 aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[5px] border-white bg-[#cfe9fb] shadow-[0_10px_24px_-10px_rgb(120_80_40/0.45)]">
        <Image src={profile.image} alt="돼지쌤" fill priority sizes="200px" className="object-cover" />
      </div>

      {/* 과목 버튼 — 버튼 원의 중심이 궤도 위에 오도록 배치 (이름표는 아래로) */}
      {profile.subjects.map((subject, i) => (
        <Link
          key={subject.id}
          href={`/subject/${subject.id}`}
          style={{
            left: `${CENTER + positions[i].cos * ORBIT}%`,
            top: `${CENTER - positions[i].sin * ORBIT}%`,
          }}
          className="group absolute w-[24%] -translate-x-1/2 outline-none"
        >
          {/* margin-top %는 너비 기준 → -50% = 원 반지름만큼 위로 */}
          <span className="-mt-[50%] block transition-transform duration-150 group-hover:scale-105 group-focus-visible:scale-105 group-active:scale-95">
            <GlossyCircle tone={subject.tone} icon={subject.icon} label={subject.label} iconClass="text-5xl sm:text-6xl" />
          </span>
        </Link>
      ))}
    </div>
  );
}
