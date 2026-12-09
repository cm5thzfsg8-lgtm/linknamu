import MindMap from "@/components/MindMap";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-10">
      <h1 className="sr-only">{profile.name}의 학습지도 링크</h1>
      <MindMap profile={profile} />
      <p className="mt-6 text-sm text-neutral-500">동그라미를 눌러 학습지도로 이동하세요</p>
    </main>
  );
}
