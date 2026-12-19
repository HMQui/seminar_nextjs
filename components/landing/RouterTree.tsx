"use client";

import { useState } from "react";

const files = [
  ["app/page.tsx", "/", "Trang chủ"],
  ["app/about/page.tsx", "/about", "Mỗi thư mục là một đoạn URL"],
  ["app/blog/page.tsx", "/blog", "Danh sách bài viết"],
  ["app/blog/[slug]/page.tsx", "/blog/hello-nextjs", "[slug] là tham số động"],
  ["app/blog/[slug]/loading.tsx", "/blog/hello-nextjs", "Giao diện chờ, tự động hiện khi đang tải"],
  ["app/layout.tsx", "mọi trang", "Layout dùng chung, giữ nguyên khi chuyển trang"],
  ["app/api/hello/route.ts", "/api/hello", "API trả JSON, không có giao diện"],
  ["app/not-found.tsx", "URL không tồn tại", "Trang 404 tuỳ biến"],
] as const;

export default function RouterTree() {
  const [i, setI] = useState(1);
  const [path, url, note] = files[i];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ul className="rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-sm">
        {files.map(([p], idx) => (
          <li key={p}>
            <button onClick={() => setI(idx)}
              className={`w-full rounded-lg px-3 py-2 text-left transition ${idx === i ? "bg-white/10 text-white" : "text-neutral-400 hover:bg-white/5"}`}>
              📄 {p}
            </button>
          </li>
        ))}
      </ul>
      <div className="flex flex-col justify-center rounded-xl border border-white/10 bg-[#0a0a0a] p-8">
        <p className="text-sm text-neutral-500">File</p>
        <p className="mb-6 font-mono text-[#52a8ff]">{path}</p>
        <p className="text-sm text-neutral-500">Tương ứng với</p>
        <p className="mb-6 break-all font-mono text-3xl font-semibold">{url}</p>
        <p className="text-neutral-400">{note}</p>
      </div>
    </div>
  );
}
