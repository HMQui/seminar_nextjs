"use client";

import { useEffect, useState } from "react";
import Note from "@/components/Note";

export default function Page() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setTime(new Date().toLocaleTimeString("vi-VN")), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <h1 className="text-3xl font-semibold">CSR: Client-Side Rendering</h1>
      <Note what="Trình duyệt tải JS rồi mới lấy dữ liệu và vẽ." observe="F5: thấy 'Loading…' trước, 1.5 giây sau mới có giờ. Chọn View Source: HTML không chứa giờ." />
      <p className="text-3xl font-mono">Giờ trình duyệt: {time ?? "Loading…"}</p>
    </>
  );
}
