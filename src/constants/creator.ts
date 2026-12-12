import type { SkillCategory } from "@/types/portfolio";

export const CREATOR_PROFILE = {
  title: "AI Video Creator · Phim ngắn drama",
  subtitle:
    "Em theo đuổi mảng phim ngắn dọc bằng AI: biến kịch bản thành phân cảnh, tạo hình ảnh, soi lỗi và dựng thành tập phim.",
  about: [
    "Em là sinh viên năm cuối ngành Lập trình Web tại Đại học Phenikaa, đang mở rộng sang sản xuất phim ngắn bằng AI qua các dự án thực hành cá nhân.",
    "Nền tảng lập trình giúp em làm việc có quy trình: chia tập phim thành từng cảnh, viết mô tả cố định cho nhân vật, tự động hoá khâu lồng tiếng, phụ đề và xuất video.",
  ],
  stats: [
    { value: "90s", label: "Thời lượng mỗi tập đã viết" },
    { value: "16", label: "Cảnh được phân trong tập 1" },
    { value: "10", label: "Tập đã phác hướng truyện" },
    { value: "9:16", label: "Định dạng video dọc" },
  ],
  highlights: [
    "Kịch bản drama có móc mở đầu và cú lật",
    "Prompt nhân vật, bối cảnh nhất quán",
    "Soi lỗi ảnh AI theo từng cảnh",
    "Dựng, lồng tiếng, phụ đề",
  ],
  pipeline: ["Kịch bản", "Tạo hình", "Phân cảnh", "Tạo ảnh", "Soi lỗi", "Âm thanh", "Dựng"],
};

export const CREATOR_SKILLS: SkillCategory[] = [
  {
    title: "Kể chuyện bằng hình",
    skills: [
      { name: "Kịch bản tập 90 giây", level: "Thực hành" },
      { name: "Móc mở đầu, cú lật cuối tập", level: "Thực hành" },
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

// Video minh chứng: KHÔNG đưa file video vào repo.
// Dán link (YouTube, TikTok, Drive...) vào "url"; muốn đổi ảnh thì thay file trong public/creator/frames.
// "url" còn trống thì ảnh hiển thị bình thường và chưa bấm được.
export interface Capability {
  title: string;
  points: string[];
  video?: { image: string; url: string };
}

export const CREATOR_CAPABILITIES: Capability[] = [
  {
    title: "Từ kịch bản đến shot",
    video: { image: "/creator/frames/kich-ban.jpg", url: "" },
    points: [
      "Tách tập phim thành từng cảnh, mỗi cảnh một ý và một thời lượng cụ thể.",
      "Mỗi cảnh ghi rõ khung hình đầu, hành động, chuyển động máy và lời thoại.",
      "Xen cận cảnh chi tiết với trung cảnh để người xem hiểu chuyện mà không cần giải thích dài.",
    ],
  },
  {
    title: "Nhân vật, bối cảnh, đạo cụ",
    video: { image: "/creator/frames/nhan-vat.jpg", url: "" },
    points: [
      "Viết hồ sơ ngoại hình cố định: tuổi, tóc, màu mắt, trang phục, dấu nhận diện.",
      "Dùng lại đúng đoạn mô tả đó ở mọi prompt, cố định bối cảnh và nguồn sáng.",
      "Tạo nhiều phương án cho mỗi cảnh rồi chọn ảnh khớp nhất.",
    ],
  },
  {
    title: "Hội thoại, biểu cảm, camera",
    video: { image: "/creator/frames/hoi-thoai.jpg", url: "" },
    points: [
      "Viết thoại ngắn, mỗi câu đẩy xung đột hoặc hé một manh mối.",
      "Chỉ định biểu cảm và hướng nhìn cho từng nhân vật trong cảnh đối thoại.",
      "Viết prompt chuyển động cho từng cảnh để đưa vào công cụ image-to-video.",
    ],
  },
  {
    title: "Kiểm soát chất lượng",
    video: { image: "/creator/frames/chat-luong.jpg", url: "" },
    points: [
      "Soi bàn tay, khuôn mặt, số lượng nhân vật và đạo cụ bị sai.",
      "Đối chiếu trang phục, ánh sáng, vị trí giữa các cảnh liền nhau.",
      "Sửa mô tả theo đúng lỗi rồi tạo lại, không dùng ảnh chưa đạt.",
    ],
  },
  {
    title: "Hậu kỳ",
    video: { image: "/creator/frames/hau-ky.jpg", url: "" },
    points: [
      "Căn nhịp dựng theo lời thoại, chọn chỗ cắt và chuyển cảnh.",
      "Mỗi nhân vật một giọng, thêm tiếng môi trường và hiệu ứng.",
      "Chèn phụ đề, chữ trên hình và xuất video dọc đúng thời lượng.",
    ],
  },
  {
    title: "Thái độ làm việc",
    points: [
      "Nhận góp ý của người duyệt và sửa đến khi đạt yêu cầu.",
      "Báo đúng tình trạng sản phẩm, gồm cả phần chưa làm được.",
      "Đã quen làm việc theo sprint trong các kỳ thực tập phần mềm.",
    ],
  },
];

export const CREATOR_STEPS = [
  { title: "Ý tưởng & kịch bản", text: "Chốt thể loại, xung đột chính, móc mở đầu và cú lật cuối tập." },
  { title: "Tạo hình", text: "Lập hồ sơ nhân vật, bối cảnh, đạo cụ và phong cách hình ảnh." },
  { title: "Phân cảnh", text: "Lên danh sách cảnh với cỡ cảnh, góc máy, chuyển động và thời lượng." },
  { title: "Tạo ảnh & soi lỗi", text: "Tạo nhiều phương án, loại ảnh lỗi, sửa prompt và tạo lại." },
  { title: "Âm thanh & dựng", text: "Lồng tiếng, thêm tiếng động, phụ đề, ghép cảnh và xuất bản." },
];
