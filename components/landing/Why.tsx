"use client";

import { useEffect, useState } from "react";

const flows = {
  csr: {
    name: "React thuần (CSR)",
    steps: [
      ["Nhận HTML", "<div id=\"root\"></div> — trang trắng", 15],
      ["Tải và chạy JS", "Trình duyệt tải bundle, chạy React", 55],
      ["Gọi API", "Chờ dữ liệu từ server", 85],
      ["Thấy nội dung", "Người dùng mới thấy trang", 100],
    ],
  },
  next: {
    name: "Next.js (SSR / SSG)",
    steps: [
      ["Nhận HTML đầy đủ", "Nội dung đã nằm sẵn trong HTML", 20],
      ["Thấy nội dung", "Người dùng đọc được ngay, bot cũng đọc được", 35],
      ["Tải JS (nền)", "Chỉ phần cần tương tác", 70],
      ["Hydrate", "Trang trở nên tương tác", 100],
    ],
  },
} as const;

export default function Why() {
  const [mode, setMode] = useState<keyof typeof flows>("csr");
  const [step, setStep] = useState(0);
  const flow = flows[mode];

  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s < 3 ? s + 1 : s)), 900);
    return () => clearInterval(t);
  }, [mode]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
      <div className="space-y-4 text-neutral-400">
        <p><b className="text-white">Vấn đề:</b> với React thuần, trình duyệt nhận một trang trống, rồi mới tải JS để vẽ. Lần đầu chậm, và công cụ tìm kiếm khó đọc nội dung.</p>
        <p><b className="text-white">Next.js:</b> server tạo sẵn HTML có nội dung, JS tải sau để thêm tương tác. Bạn vẫn viết React như cũ.</p>
        <p><b className="text-white">Thêm vào đó:</b> routing theo thư mục, tối ưu ảnh, font, SEO, API route, tất cả đi kèm sẵn. Bạn không phải ghép từng công cụ.</p>
      </div>
      <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
        <div className="mb-5 flex gap-2">
          {(Object.keys(flows) as (keyof typeof flows)[]).map((k) => (
            <button key={k} onClick={() => { setMode(k); setStep(0); }}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${mode === k ? "bg-white text-black" : "bg-white/10 hover:bg-white/20"}`}>
              {flows[k].name}
            </button>
          ))}
        </div>
        <div className="mb-6 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-[#0070f3] to-[#52a8ff] transition-all duration-700"
            style={{ width: `${flow.steps[step][2]}%` }} />
        </div>
        <ol className="space-y-3">
          {flow.steps.map(([title, desc], i) => (
            <li key={title} className={`rounded-lg border p-3 transition ${i <= step ? "border-white/20 bg-white/5" : "border-transparent opacity-30"}`}>
              <p className="font-semibold">{i + 1}. {title}</p>
              <p className="font-mono text-sm text-neutral-400">{desc}</p>
            </li>
          ))}
        </ol>
        <button onClick={() => { setStep(0); }} className="mt-4 text-sm text-[#52a8ff] hover:underline">↻ Chạy lại</button>
      </div>
    </div>
  );
}
