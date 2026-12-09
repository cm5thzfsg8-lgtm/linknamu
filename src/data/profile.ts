export type StudyLink = {
  id: string;
  label: string;
  url: string;
  /** 버튼 테두리·글자 색 (와이어프레임 기준) */
  color: string;
};

export type Profile = {
  name: string;
  image: string;
  links: StudyLink[];
};

// TODO: url 값을 실제 학습지도 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "돼지쌤네 학교",
  image: "/profile.svg",
  links: [
    { id: "korean", label: "국어", url: "https://example.com/korean", color: "#ee8c00" },
    { id: "math", label: "수학", url: "https://example.com/math", color: "#2f9e44" },
    { id: "integrated", label: "통합교과", url: "https://example.com/integrated", color: "#e03131" },
  ],
};
