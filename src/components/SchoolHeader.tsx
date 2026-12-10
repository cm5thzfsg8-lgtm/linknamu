import Image from "next/image";
import { profile } from "@/data/profile";

/** 하늘색 배경 + 구름이 있는 상단 제목 */
export default function SchoolHeader({ showPig = false }: { showPig?: boolean }) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-[#bfe3fa] to-[#e3f3fd] px-4 pb-5 pt-6">
      <Cloud className="absolute -left-4 top-3 w-20 opacity-90" />
      <Cloud className="absolute -right-3 top-8 w-24 opacity-90" />
      <div className="relative mx-auto flex max-w-md items-center justify-center gap-3">
        {showPig && (
          <Image
            src={profile.image}
            alt=""
            width={72}
            height={72}
            className="h-16 w-16 shrink-0 rounded-full border-[3px] border-white object-cover shadow-sm sm:h-[72px] sm:w-[72px]"
          />
        )}
        <div className="text-center">
          <h1 className="relative inline-block text-4xl text-[#3b2a20] sm:text-[2.6rem]">
            {profile.name}
            <span className="absolute inset-x-1 -bottom-1 h-1.5 rounded-full bg-[#f58fa0]/70" aria-hidden />
          </h1>
          <p className="mt-2 text-base text-[#5a4638]">{profile.tagline}</p>
        </div>
      </div>
    </header>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 50" className={className} aria-hidden>
      <path
        d="M20 45 a15 15 0 0 1 2-30 a20 20 0 0 1 36-6 a16 16 0 0 1 26 12 a12 12 0 0 1-2 24 z"
        fill="white"
      />
    </svg>
  );
}
