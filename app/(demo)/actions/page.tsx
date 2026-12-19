import type { Metadata } from "next";
import Note from "@/components/Note";
import { addNote, getNotes } from "./actions";

export const metadata: Metadata = { title: "Server Actions" };
export const dynamic = "force-dynamic";

export default async function Page() {
  const notes = await getNotes();
  return (
    <>
      <h1 className="text-3xl font-semibold">Server Actions</h1>
      <Note what="Form gọi thẳng một hàm chạy trên server, không cần viết API route hay fetch." observe="Nhập ghi chú rồi gửi: danh sách cập nhật. Mở Network: có 1 request POST, không có code fetch nào trong dự án." />
      <form action={addNote} className="mb-6 flex gap-2">
        <input name="text" required className="flex-1 rounded-md border border-white/15 bg-[#0a0a0a] p-2 outline-none focus:border-[#52a8ff]" placeholder="Ghi chú…" />
        <button className="rounded bg-[#ededed] px-4 text-black hover:bg-[#ccc]">Thêm</button>
      </form>
      <ul className="list-disc space-y-1 pl-6">
        {notes.map((n, i) => <li key={i}>{n}</li>)}
      </ul>
    </>
  );
}
