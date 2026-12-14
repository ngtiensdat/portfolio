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
    title: "Cô tạp vụ bí ẩn",
    format: "Phim ngắn AI người thật",
    image: "/creator/videos/co-tap-vu.jpg",
    url: "/creator/videos/co-tap-vu.mp4",
  },
  {
    title: "Cuộc gọi từ 10 năm sau",
    format: "Hoạt hình vẽ tay",
    image: "/creator/videos/cuoc-goi.jpg",
    url: "/creator/videos/cuoc-goi.mp4",
  },
  {
    title: "Một ly cà phê mỗi ngày",
    format: "Hoạt hình 3D, ẩn dụ đồ vật",
    image: "/creator/videos/ly-ca-phe.jpg",
    url: "/creator/videos/ly-ca-phe.mp4",
  },
  {
    title: "Vì sao trời xanh?",
    format: "Đồ hoạ chuyển động",
    image: "/creator/videos/troi-xanh.jpg",
    url: "/creator/videos/troi-xanh.mp4",
  },
  {
    title: "Mỗi ngày tốt hơn 1%",
    format: "Hoạt hình biểu đồ",
    image: "/creator/videos/mot-phan-tram.jpg",
    url: "/creator/videos/mot-phan-tram.mp4",
  },
];
