import type { Metadata } from "next";
import Image from "next/image";
import Note from "@/components/Note";

export const metadata: Metadata = { title: "Tối ưu" };

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-semibold">next/image và next/font</h1>
      <Note what="next/image tự đổi kích thước và định dạng (WebP/AVIF), lazy-load. Font (next/font) được tải sẵn, không bị giật chữ." observe="DevTools → Network → Img: so dung lượng ảnh gốc (thẻ img) với ảnh qua next/image." />
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="mb-1 font-semibold">&lt;img&gt; thường (file gốc)</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- intentional: compare with next/image */}
          <img src="/big.jpg" alt="Ảnh gốc" className="h-auto w-full" />
        </div>
        <div>
          <p className="mb-1 font-semibold">&lt;Image&gt; của Next.js</p>
          <Image src="/big.jpg" alt="Ảnh tối ưu" width={2400} height={1600} sizes="(min-width: 768px) 400px, 100vw" className="h-auto w-full" />
        </div>
      </div>
    </>
  );
}
