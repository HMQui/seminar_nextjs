const features = [
  ["🖼️", "next/image", "Tự đổi kích thước, định dạng WebP/AVIF và lazy-load."],
  ["🔤", "next/font", "Font tải sẵn, không bị giật chữ khi mở trang."],
  ["⚡", "next/link", "Prefetch trang kế tiếp, chuyển trang gần như tức thì."],
  ["🔎", "Metadata API", "Khai báo title, description, Open Graph cho SEO."],
  ["📮", "Server Actions", "Form gọi thẳng hàm trên server, không cần viết API."],
  ["🔌", "Route Handlers", "Viết API ngay trong dự án bằng file route.ts."],
  ["🛡️", "Middleware / Proxy", "Chạy trước request: redirect, xác thực, đa ngôn ngữ."],
  ["🚀", "Turbopack", "Bundler mới, khởi động và cập nhật khi dev rất nhanh."],
];

// Bordered cell grid, like the feature grid on nextjs.org.
export default function Features() {
  return (
    <div className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {features.map(([icon, title, desc]) => (
        <div key={title} className="group border-b border-r border-white/10 p-6 transition hover:bg-[#0a0a0a]">
          <div className="text-2xl grayscale transition group-hover:grayscale-0">{icon}</div>
          <h3 className="mt-4 font-medium">{title} <span className="inline-block text-neutral-500 transition group-hover:translate-x-1 group-hover:text-white">→</span></h3>
          <p className="mt-2 text-sm leading-6 text-neutral-400">{desc}</p>
        </div>
      ))}
    </div>
  );
}
