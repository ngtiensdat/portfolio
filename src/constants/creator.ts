export const CREATOR_VIDEOS = [
  {
    id: "hai-tim",
    title: "Nếu con người có 2 trái tim?",
    genre: "Video TikTok giải thích · khoảng 30 giây · 9:16",
    src: "/creator/hai-tim.mp4",
    poster: "/creator/hai-tim.jpg",
    note: "Hình vẽ tay dựng hoàn toàn bằng code Python, giọng đọc tổng hợp.",
  },
];

// Thêm ảnh storyboard vào đây khi phim tập 1 dựng xong; danh sách rỗng thì trang ẩn mục này.
export const CREATOR_SHOTS: { caption: string; src: string }[] = [];

export const CREATOR_STEPS = [
  { title: "Ý tưởng & kịch bản", text: "Mở đầu bằng câu hỏi giữ chân, mỗi tập kết bằng một cú lật." },
  { title: "Thiết kế nhân vật", text: "Mô tả cố định khuôn mặt, tóc, trang phục và bối cảnh để giữ nhất quán." },
  { title: "Storyboard 16 cảnh", text: "Mỗi cảnh có khung hình đầu, chuyển động, thời lượng và lời thoại." },
  { title: "Tạo ảnh & soi lỗi", text: "Tạo nhiều phương án, loại ảnh sai tay, sai mặt, sai đạo cụ rồi tạo lại." },
  { title: "Giọng, âm thanh, dựng", text: "Mỗi nhân vật một giọng, thêm tiếng động, phụ đề, xuất video dọc." },
];

export const CREATOR_TOOLS = [
  "Python (Skia)",
  "FFmpeg",
  "edge-tts",
  "Flux qua Pollinations",
  "Trợ lý AI (Claude)",
];
