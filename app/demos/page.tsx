import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Demo trực tiếp" };

const demos = [
  ["/rendering/ssg", "SSG", "F5: giờ không đổi", "🧊"],
  ["/rendering/ssr", "SSR", "F5: giờ đổi mỗi lần", "🔥"],
  ["/rendering/isr", "ISR", "Giờ đổi sau 10 giây", "♻️"],
  ["/rendering/csr", "CSR", "Loading rồi mới có dữ liệu", "🖥️"],
  ["/components", "Server vs Client", "JS nào được gửi xuống", "🧩"],
  ["/posts", "Dynamic route", "loading.tsx và fetch trên server", "🔗"],
  ["/streaming", "Streaming", "Hiện từng phần của trang", "🌊"],
  ["/actions", "Server Actions", "Form không cần API", "📮"],
  ["/optimize", "next/image", "So sánh dung lượng ảnh", "🖼️"],
  ["/api/hello", "Route Handler", "API trả JSON", "🔌"],
  ["/error-demo", "Xử lý lỗi", "error.tsx và 404", "🛟"],
];

export default function Demos() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-20">
      <h1 className="text-5xl font-extrabold tracking-tight">Demo <span className="grad-text">trực tiếp</span></h1>
      <p className="mt-4 max-w-2xl text-lg text-zinc-400">Mỗi trang có phần &quot;Cách quan sát&quot; hướng dẫn bạn làm gì để thấy khác biệt. Nên chạy bản build (<code className="text-cyan-300">npm start</code>).</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map(([href, title, desc, icon]) => (
          <Link key={href} href={href} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-violet-400/50">
            <div className="text-3xl">{icon}</div>
            <h2 className="mt-3 text-xl font-bold">{title}</h2>
            <p className="text-zinc-400">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
