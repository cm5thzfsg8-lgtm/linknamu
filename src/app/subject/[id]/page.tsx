import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SchoolHeader from "@/components/SchoolHeader";
import StudyButton from "@/components/StudyButton";
import { getSubject, profile } from "@/data/profile";

export function generateStaticParams() {
  return profile.subjects.map((s) => ({ id: s.id }));
}

export async function generateMetadata(props: PageProps<"/subject/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const subject = getSubject(id);
  return { title: subject ? `${subject.label} | ${profile.name}` : profile.name };
}

export default async function SubjectPage(props: PageProps<"/subject/[id]">) {
  const { id } = await props.params;
  const subject = getSubject(id);
  if (!subject) notFound();

  return (
    <>
      <SchoolHeader showPig />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-10 pt-4">
        <Link
          href="/"
          className="self-start rounded-full bg-white px-4 py-1.5 text-base text-[#5a4638] shadow-sm transition-colors hover:bg-[#fff1e6]"
        >
          ← 처음으로
        </Link>

        <section className="relative mt-4 rounded-3xl bg-white px-6 py-5 text-center shadow-[0_6px_20px_-12px_rgb(120_80_40/0.35)]">
          <Sparkle className="absolute left-5 top-1/2 w-7 -translate-y-1/2" />
          <Sparkle className="absolute right-5 top-1/2 w-6 -translate-y-1/2" />
          <p className="text-lg text-[#a0826d]">{subject.label}</p>
          <h2 className="relative inline-block text-3xl text-[#3b2a20]">
            무엇을 공부할까요?
            <span className="absolute inset-x-2 -bottom-1 h-1.5 rounded-full bg-[#f58fa0]/70" aria-hidden />
          </h2>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-x-[8%] gap-y-7">
          {subject.items.map((item) => (
            <StudyButton key={item.id} subjectId={subject.id} item={item} />
          ))}
        </div>

        <aside className="mt-10 flex items-center gap-2 rounded-3xl border-2 border-[#f8c9cf] bg-white py-3 pl-4 pr-2">
          <div className="flex-1">
            <span className="inline-block rounded-full bg-[#f2707e] px-3 pb-0.5 pt-1 text-sm text-white">오늘의 한마디</span>
            <p className="mt-2 rounded-2xl bg-[#fdeff0] px-4 py-3 text-lg leading-snug text-[#3b2a20]">{subject.cheer}</p>
          </div>
          <Image src="/pig-reading.png" alt="" width={112} height={100} className="w-24 shrink-0 sm:w-28" />
        </aside>
      </main>
    </>
  );
}

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 2 C13 9 15 11 22 12 C15 13 13 15 12 22 C11 15 9 13 2 12 C9 11 11 9 12 2 Z" fill="#fcd34d" />
    </svg>
  );
}
