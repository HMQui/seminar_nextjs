import type { Metadata } from "next";
import { Suspense } from "react";
import Note from "@/components/Note";

export const metadata: Metadata = { title: "Streaming" };
export const dynamic = "force-dynamic";

async function Slow() {
  await new Promise((r) => setTimeout(r, 3000));
  return <p className="rounded bg-emerald-500/20 p-4">Khối chậm đã tải xong sau 3 giây.</p>;
}

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Streaming với Suspense</h1>
      <Note what="Server gửi phần đã sẵn sàng trước, phần chậm gửi sau khi xong." observe="F5: khối nhanh và tiêu đề hiện ngay, khối chậm hiện sau 3 giây, không chặn cả trang." />
      <p className="mb-4 rounded bg-sky-500/20 p-4">Khối nhanh: hiện ngay lập tức.</p>
      <Suspense fallback={<p className="animate-pulse rounded bg-white/10 p-4">Đang tải khối chậm…</p>}>
        <Slow />
      </Suspense>
    </>
  );
}
