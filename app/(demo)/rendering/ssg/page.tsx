import type { Metadata } from "next";
import Note from "@/components/Note";
import Time from "@/components/Time";

export const metadata: Metadata = { title: "SSG" };

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-semibold">SSG: Static Site Generation</h1>
      <Note what="HTML được tạo một lần lúc build, sau đó chỉ phát lại file tĩnh." observe="F5 nhiều lần: giờ KHÔNG đổi (đó là giờ lúc build). Chỉ đúng với bản build, không đúng với npm run dev." />
      <Time label="Giờ lúc build" />
    </>
  );
}
