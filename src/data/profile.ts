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
        { id: "emotion-cards", label: "감정카드", icon: "😊", tone: "pink", url: "https://cm5thzfsg8-lgtm.github.io/mind/" },
        { id: "emotion-drawing", label: "감정표정그리기", icon: "🎨", tone: "blue", url: "https://cm5thzfsg8-lgtm.github.io/mindgame/" },
        { id: "chosung", label: "초성 퀴즈", icon: "ㄱ", tone: "purple", url: "https://cm5thzfsg8-lgtm.github.io/chosung/" },
      ],
    },
    {
      id: "math",
      label: "수학",
      icon: "+",
      tone: "green",
      cheer: "천천히 생각하면 답이 보여요!",
      items: [
        { id: "plus-minus", label: "덧셈과 뺄셈", icon: "±", tone: "blue", url: "https://cm5thzfsg8-lgtm.github.io/plusminus/" },
        { id: "number-tug", label: "숫자 줄다리기", icon: "🪢", tone: "orange", url: "https://cm5thzfsg8-lgtm.github.io/numbertug/" },
        { id: "land-grid", label: "땅따먹기 격자", icon: "🚩", tone: "purple", url: "https://cm5thzfsg8-lgtm.github.io/landgrid/" },
        { id: "treasure", label: "보물 지도 찾기", icon: "🗺️", tone: "green", url: "https://cm5thzfsg8-lgtm.github.io/treasure/" },
      ],
    },
    {
      id: "integrated",
      label: "통합교과",
      icon: "♪",
      tone: "red",
      cheer: "주변을 잘 살펴보면 재미있는 게 가득해요!",
      items: [
        { id: "dinosaur", label: "공룡 관찰하기", icon: "🦖", tone: "orange", url: "https://cm5thzfsg8-lgtm.github.io/dinosour/" },
        { id: "body-talk", label: "몸으로 말해요", icon: "🙆", tone: "pink", url: "https://cm5thzfsg8-lgtm.github.io/bodytalk/" },
        { id: "winter-tug", label: "겨울 안전 줄다리기", icon: "⛄", tone: "blue", url: "https://cm5thzfsg8-lgtm.github.io/wintertug/" },
        { id: "piece-pic", label: "조각 그림 퀴즈", icon: "🧩", tone: "green", url: "https://cm5thzfsg8-lgtm.github.io/piecepic/" },
        { id: "missing", label: "무엇이 없어졌을까?", icon: "🔍", tone: "purple", url: "https://cm5thzfsg8-lgtm.github.io/missing/" },
      ],
    },
  ],
};

export function getSubject(id: string) {
  return profile.subjects.find((s) => s.id === id);
}
