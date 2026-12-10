/** 버튼 색 이름 — 실제 색 값은 src/components/GlossyCircle.tsx 의 PALETTE */
export type Tone = "blue" | "orange" | "green" | "purple" | "red" | "pink";

/** 과목 페이지에서 누르는 실제 학습지도 링크 */
export type StudyItem = {
  id: string;
  label: string;
  /** 동그라미 안에 크게 들어갈 글자·기호 */
  icon: string;
  tone: Tone;
  url: string;
};

/** 메인 화면 마인드맵의 과목 버튼 */
export type Subject = {
  id: string;
  label: string;
  icon: string;
  tone: Tone;
  /** 과목 페이지 아래 "오늘의 한마디" */
  cheer: string;
  items: StudyItem[];
};

export type Profile = {
  name: string;
  tagline: string;
  image: string;
  subjects: Subject[];
};

// TODO: url 값을 실제 학습지도 링크로 바꿔 주세요. 항목은 더하거나 빼도 됩니다.
export const profile: Profile = {
  name: "돼지쌤네 학교",
  tagline: "오늘도 즐겁게 배워요!",
  image: "/pig-teacher.png",
  subjects: [
    {
      id: "korean",
      label: "국어",
      icon: "가",
      tone: "orange",
      cheer: "소리 내어 또박또박 읽어 봐요!",
      items: [
        { id: "letters", label: "한글 익히기", icon: "ㄱ", tone: "blue", url: "https://example.com/korean/letters" },
        { id: "dictation", label: "받아쓰기", icon: "✎", tone: "orange", url: "https://example.com/korean/dictation" },
        { id: "reading", label: "책 읽기", icon: "책", tone: "green", url: "https://example.com/korean/reading" },
        { id: "writing", label: "글쓰기", icon: "글", tone: "purple", url: "https://example.com/korean/writing" },
      ],
    },
    {
      id: "math",
      label: "수학",
      icon: "+",
      tone: "green",
      cheer: "천천히 생각하면 답이 보여요!",
      items: [
        { id: "add", label: "덧셈", icon: "+", tone: "blue", url: "https://example.com/math/add" },
        { id: "subtract", label: "뺄셈", icon: "−", tone: "orange", url: "https://example.com/math/subtract" },
        { id: "multiply", label: "곱셈", icon: "×", tone: "green", url: "https://example.com/math/multiply" },
        { id: "divide", label: "나눗셈", icon: "÷", tone: "purple", url: "https://example.com/math/divide" },
      ],
    },
    {
      id: "integrated",
      label: "통합교과",
      icon: "♪",
      tone: "red",
      cheer: "주변을 잘 살펴보면 재미있는 게 가득해요!",
      items: [
        { id: "right-life", label: "바른 생활", icon: "♥", tone: "blue", url: "https://example.com/integrated/right" },
        { id: "wise-life", label: "슬기로운 생활", icon: "?", tone: "orange", url: "https://example.com/integrated/wise" },
        { id: "fun-life", label: "즐거운 생활", icon: "♪", tone: "green", url: "https://example.com/integrated/fun" },
      ],
    },
  ],
};

export function getSubject(id: string) {
  return profile.subjects.find((s) => s.id === id);
}
