// Mỗi video một ảnh cắt từ chính video đó.
// Dán link vào "url" là xem được ngay trên trang: YouTube, TikTok, Google Drive hoặc file .mp4.
// "url" còn trống thì chỉ hiển thị ảnh.
export interface CreatorVideo {
  title: string;
  format: string;
  image: string;
  url: string;
}

export const CREATOR_VIDEOS: CreatorVideo[] = [
  {
    title: "Cuộc gọi từ 10 năm sau",
    format: "Hoạt hình vẽ tay",
    image: "/creator/videos/cuoc-goi.jpg",
    url: "",
  },
  {
    title: "Một ly cà phê mỗi ngày",
    format: "Hoạt hình 3D, ẩn dụ đồ vật",
    image: "/creator/videos/ly-ca-phe.jpg",
    url: "",
  },
  {
    title: "Hai trái tim",
    format: "Hoạt hình vẽ tay",
    image: "/creator/videos/hai-tim.jpg",
    url: "",
  },
];
