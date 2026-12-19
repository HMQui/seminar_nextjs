import type { Metadata } from "next";
import Note from "@/components/Note";
import Time from "@/components/Time";

export const metadata: Metadata = { title: "ISR" };
export const revalidate = 10;

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-semibold">ISR: Incremental Static Regeneration</h1>
      <Note what="Trang tĩnh, nhưng được tạo lại ở nền sau mỗi 10 giây (khi có người truy cập)." observe="F5 liên tục: giờ đứng yên. Đợi hơn 10 giây rồi F5 hai lần: giờ mới xuất hiện." />
      <Time label="Giờ lúc tạo trang" />
    </>
  );
}
