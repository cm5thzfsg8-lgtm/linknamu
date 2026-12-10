import type { Tone } from "@/data/profile";

/** 밝은색 → 진한색 (광택 그라데이션), 이름표 배경색 */
const PALETTE: Record<Tone, { light: string; dark: string; pill: string }> = {
  blue: { light: "#6cc0ff", dark: "#2b8ae8", pill: "#d6ebfb" },
  orange: { light: "#ffb35c", dark: "#f07a1e", pill: "#fde3cc" },
  green: { light: "#7ddc8a", dark: "#36b35a", pill: "#d3f1d9" },
  purple: { light: "#b994f5", dark: "#8659e0", pill: "#e6dcfa" },
  red: { light: "#ff8a8a", dark: "#e5484d", pill: "#fcd9d9" },
  pink: { light: "#ffa3c0", dark: "#ec5f8c", pill: "#fcdbe6" },
};

type Props = {
  tone: Tone;
  icon: string;
  label: string;
  /** 동그라미 안 기호 크기 (Tailwind 글자 크기 클래스) */
  iconClass?: string;
};

/** 예시 이미지 느낌의 반짝이는 동그라미 + 아래 이름표 */
export default function GlossyCircle({ tone, icon, label, iconClass = "text-5xl" }: Props) {
  const c = PALETTE[tone];
  return (
    <span className="flex w-full flex-col items-center">
      <span className="relative block aspect-square w-full">
        {/* 반짝이 */}
        <svg viewBox="0 0 24 24" className="absolute -right-[6%] -top-[6%] w-[24%] text-amber-300" aria-hidden>
          <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <line x1="5" y1="19" x2="11" y2="13" />
            <line x1="9" y1="22" x2="18" y2="19" />
            <line x1="2" y1="11" x2="4" y2="3" />
          </g>
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 28%, ${c.light} 0%, ${c.dark} 78%)`,
            boxShadow: `inset 0 -6px 0 rgb(0 0 0 / 0.08), 0 8px 16px -6px ${c.dark}aa`,
          }}
        >
          {/* 윗부분 하이라이트 */}
          <span className="absolute left-[18%] top-[12%] h-[16%] w-[30%] -rotate-[30deg] rounded-full bg-white/45" />
          <span className={`relative font-bold text-white drop-shadow-[0_2px_0_rgb(0_0_0/0.12)] ${iconClass}`}>
            {icon}
          </span>
        </span>
      </span>
      <span
        className="mt-2 whitespace-nowrap rounded-full px-4 pb-0.5 pt-1 text-lg leading-tight text-[#3b2a20] sm:text-xl"
        style={{ background: c.pill }}
      >
        {label}
      </span>
    </span>
  );
}
