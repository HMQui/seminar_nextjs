import type { Metadata } from "next";
import Link from "next/link";
import Note from "@/components/Note";
import Bomb from "./Bomb";

export const metadata: Metadata = { title: "Xử lý lỗi" };

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-semibold">error.tsx và not-found.tsx</h1>
      <Note what="Lỗi trong một route được cô lập bởi error.tsx; URL không tồn tại dùng not-found.tsx." observe="Bấm 'Gây lỗi' để thấy error.tsx; bấm link 404 để thấy trang không tìm thấy tuỳ biến." />
      <div className="flex items-center gap-6">
        <Bomb />
        <Link href="/khong-ton-tai" className="text-[#52a8ff] hover:underline">Mở một URL không tồn tại</Link>
      </div>
    </>
  );
}
