import type { Metadata } from "next";
import Note from "@/components/Note";
import Counter from "./Counter";

export const metadata: Metadata = { title: "Server vs Client" };

export default function Page() {
  // Runs on the server only; this code and its imports are never sent to the browser.
  const serverInfo = `Node ${process.version} trên ${process.platform}`;
  return (
    <>
      <h1 className="text-3xl font-semibold">Server Component và Client Component</h1>
      <Note what="Mặc định component chạy trên server. Chỉ file có 'use client' mới gửi JS xuống trình duyệt." observe="Mở DevTools → Network → JS: có chunk của Counter, không có code đọc process.version. Bấm nút để thấy state hoạt động." />
      <p className="mb-4 font-mono">Server Component: {serverInfo}</p>
      <Counter />
    </>
  );
}
