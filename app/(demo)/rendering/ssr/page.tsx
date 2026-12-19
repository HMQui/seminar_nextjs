import type { Metadata } from "next";
import Note from "@/components/Note";
import Time from "@/components/Time";

export const metadata: Metadata = { title: "SSR" };
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-semibold">SSR: Server-Side Rendering</h1>
      <Note what="HTML được server tạo lại ở mỗi request." observe="F5: giờ đổi mỗi lần." />
      <Time label="Giờ server" />
    </>
  );
}
