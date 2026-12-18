"use client";

import Link from "next/link";
import { useState } from "react";

const modes = [
  { id: "ssg", name: "SSG", full: "Static Site Generation", when: "Lúc build", use: "Blog, trang giới thiệu, tài liệu", demo: "/rendering/ssg",
    desc: "HTML được tạo một lần khi build rồi phát như file tĩnh. Nhanh nhất, rẻ nhất.", code: "// Mặc định khi trang không dùng dữ liệu theo request\nexport default function Page() {\n  return <h1>Giới thiệu</h1>;\n}" },
  { id: "ssr", name: "SSR", full: "Server-Side Rendering", when: "Mỗi request", use: "Dữ liệu theo người dùng, cần luôn mới", demo: "/rendering/ssr",
    desc: "Server tạo HTML mới cho mỗi lần truy cập. Luôn cập nhật, nhưng tốn tài nguyên server hơn.", code: "export const dynamic = 'force-dynamic';\n\nexport default function Page() {\n  return <p>{new Date().toString()}</p>;\n}" },
  { id: "isr", name: "ISR", full: "Incremental Static Regeneration", when: "Build + làm mới định kỳ", use: "Tin tức, danh sách sản phẩm", demo: "/rendering/isr",
    desc: "Phát trang tĩnh, nhưng tự tạo lại ở nền sau một khoảng thời gian. Nhanh như tĩnh, tươi như động.", code: "export const revalidate = 10; // giây\n\nexport default function Page() {\n  return <p>{new Date().toString()}</p>;\n}" },
  { id: "csr", name: "CSR", full: "Client-Side Rendering", when: "Trong trình duyệt", use: "Dashboard sau đăng nhập", demo: "/rendering/csr",
    desc: "Trình duyệt tải JS rồi tự lấy dữ liệu và vẽ. Vẫn dùng được trong Next.js khi bạn cần.", code: "'use client';\n\nexport default function Page() {\n  const [data, setData] = useState(null);\n  useEffect(() => { /* fetch */ }, []);\n}" },
  { id: "stream", name: "Streaming", full: "Streaming + Suspense", when: "Gửi từng phần", use: "Trang có phần dữ liệu chậm", demo: "/streaming",
    desc: "Gửi phần đã sẵn sàng trước, phần chậm hiện ra sau. Người dùng không phải chờ cả trang.", code: "<Suspense fallback={<Skeleton />}>\n  <SlowComponent />\n</Suspense>" },
];

export default function Rendering() {
  const [i, setI] = useState(0);
  const m = modes[i];
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {modes.map((x, idx) => (
          <button key={x.id} role="tab" aria-selected={idx === i} onClick={() => setI(idx)}
            className={`rounded-full px-5 py-2 font-semibold transition ${idx === i ? "bg-gradient-to-r from-violet-500 to-cyan-500 text-white" : "bg-white/10 hover:bg-white/20"}`}>
            {x.name}
          </button>
        ))}
      </div>
      <div key={m.id} className="fade-up mt-6 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold">{m.full}</h3>
          <p className="mt-3 text-zinc-400">{m.desc}</p>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex gap-2"><dt className="w-28 text-zinc-500">HTML tạo khi</dt><dd className="font-semibold">{m.when}</dd></div>
            <div className="flex gap-2"><dt className="w-28 text-zinc-500">Dùng cho</dt><dd className="font-semibold">{m.use}</dd></div>
          </dl>
          <Link href={m.demo} className="mt-6 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-black hover:bg-violet-200">Thử ngay →</Link>
        </div>
        <pre className="overflow-x-auto rounded-xl bg-black/60 p-4 font-mono text-sm leading-6 text-zinc-300"><code>{m.code}</code></pre>
      </div>
    </div>
  );
}
