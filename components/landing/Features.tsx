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

export default function Features() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {features.map(([icon, title, desc]) => (
        <div key={title} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-violet-400/50 hover:bg-white/[0.06]">
          <div className="text-3xl">{icon}</div>
          <h3 className="mt-3 font-mono font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-zinc-400">{desc}</p>
        </div>
      ))}
    </div>
  );
}
