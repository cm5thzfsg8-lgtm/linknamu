import Image from "next/image";
import type { Profile } from "@/data/profile";
import LinkBubble from "./LinkBubble";

const CENTER = 50; // %
const ORBIT = 42; // 중심에서 링크 버튼까지 거리 (%)
const PROFILE_RADIUS = 18; // 프로필 원 반지름 (%)
const BUBBLE_RADIUS = 11.5; // 링크 버튼 반지름 (%) — LinkBubble의 w-[23%]와 맞출 것

/** 와이어프레임 배치: 국어 왼쪽 위, 수학 왼쪽 아래, 통합교과 오른쪽 아래 (각도, 수학 좌표계) */
const PRESET_ANGLES: Record<number, number[]> = { 3: [135, 210, 335] };

/** 링크 버튼 방향. 프로필 아래(이름 자리, 270°)는 비워 둠 */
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
  const positions = layout(profile.links.length);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* 연결선 */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        {positions.map(({ cos, sin }, i) => (
          <line
            key={profile.links[i].id}
            x1={CENTER + cos * PROFILE_RADIUS}
            y1={CENTER - sin * PROFILE_RADIUS}
            x2={CENTER + cos * (ORBIT - BUBBLE_RADIUS)}
            y2={CENTER - sin * (ORBIT - BUBBLE_RADIUS)}
            stroke="#1f1f1f"
            strokeWidth={0.8}
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* 프로필 */}
      <div className="absolute left-1/2 top-1/2 flex w-[36%] -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <div className="relative aspect-square w-full overflow-hidden rounded-full border-[3px] border-[#1f1f1f] bg-white">
          <Image src={profile.image} alt={`${profile.name} 프로필 사진`} fill priority className="object-cover" />
        </div>
      </div>
      <p className="absolute left-1/2 top-[71%] -translate-x-1/2 whitespace-nowrap text-lg font-bold sm:text-xl">
        {profile.name}
      </p>

      {/* 링크 버튼 */}
      {profile.links.map((link, i) => (
        <LinkBubble
          key={link.id}
          link={link}
          x={CENTER + positions[i].cos * ORBIT}
          y={CENTER - positions[i].sin * ORBIT}
        />
      ))}
    </div>
  );
}
