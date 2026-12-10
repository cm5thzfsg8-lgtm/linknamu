import MindMap from "@/components/MindMap";
import SchoolHeader from "@/components/SchoolHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <SchoolHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-4 pb-10 pt-6">
        <MindMap profile={profile} />
        <p className="mt-2 rounded-full bg-white px-5 pb-1.5 pt-2 text-lg text-[#5a4638] shadow-sm">
          공부할 과목을 눌러 보세요!
        </p>
      </main>
    </>
  );
}
