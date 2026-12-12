import type { SkillCategory } from "@/types/portfolio";

export const CREATOR_PROFILE = {
  title: "AI Video Creator · Video ngắn dọc",
  subtitle:
    "Em làm video ngắn dọc với sự hỗ trợ của AI: viết kịch bản, chia cảnh, dựng hình, lồng tiếng và phụ đề.",
};

export const CREATOR_SKILLS: SkillCategory[] = [
  {
    title: "Kể chuyện bằng hình",
    skills: [
      { name: "Kịch bản video ngắn", level: "Thực hành" },
      { name: "Móc mở đầu, cú lật cuối video", level: "Thực hành" },
      { name: "Chia cảnh và thời lượng", level: "Thực hành" },
      { name: "Góc máy, cỡ cảnh", level: "Thực hành" },
    ],
  },
  {
    title: "Hình ảnh & nhân vật",
    skills: [
      { name: "Viết prompt tạo ảnh", level: "Thực hành" },
      { name: "Mô tả tham chiếu nhân vật", level: "Thực hành" },
      { name: "Bối cảnh, đạo cụ", level: "Thực hành" },
      { name: "Prompt cho image-to-video", level: "Thực hành" },
    ],
  },
  {
    title: "Hậu kỳ & công cụ",
    skills: [
      { name: "Giọng đọc tổng hợp (edge-tts)", level: "Thực hành" },
      { name: "Tiếng động, phụ đề", level: "Thực hành" },
      { name: "Python + FFmpeg", level: "Thực hành" },
      { name: "Trợ lý AI (Claude)", level: "Thực hành" },
    ],
  },
  {
    title: "Làm việc nhóm & tiến độ",
    skills: [
      { name: "Tiếp nhận feedback, chỉnh sửa", level: "Thực tập" },
      { name: "Agile/Scrum", level: "Thực tập" },
      { name: "Quản lý phiên bản bằng Git", level: "Thực tập" },
      { name: "Phối hợp trong đội", level: "Thực tập" },
    ],
  },
];
