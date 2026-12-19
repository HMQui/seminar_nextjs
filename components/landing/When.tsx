import Link from "next/link";

export default function When() {
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-6">
          <h3 className="mb-3 text-xl font-bold text-emerald-300">Nên dùng khi</h3>
          <ul className="space-y-2 text-neutral-300">
            <li>✓ Cần SEO và tốc độ tải lần đầu (blog, bán hàng, tin tức)</li>
            <li>✓ Muốn một framework có đủ routing, render, tối ưu</li>
            <li>✓ Làm full-stack nhỏ và vừa trong một dự án</li>
            <li>✓ Đã biết React</li>
          </ul>
        </div>
        <div className="rounded-xl border border-rose-400/30 bg-rose-400/5 p-6">
          <h3 className="mb-3 text-xl font-bold text-rose-300">Cân nhắc khi</h3>
          <ul className="space-y-2 text-neutral-300">
            <li>✗ App thuần client, không cần SEO: Vite + React nhẹ hơn</li>
            <li>✗ Backend nặng: nên tách backend riêng</li>
            <li>✗ Một số tính năng chạy tốt nhất trên Vercel (lock-in)</li>
            <li>✗ Cache và Server Components có đường học dốc, hành vi đổi theo phiên bản</li>
          </ul>
        </div>
      </div>
      <div className="mt-16 rounded-xl border border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(0,112,243,0.22),transparent_70%)] p-10 text-center">
        <h3 className="text-3xl font-semibold">Xem tận mắt thay vì chỉ đọc</h3>
        <p className="mx-auto mt-3 max-w-xl text-neutral-300">Mỗi khái niệm ở trên có một trang demo chạy thật: F5 để thấy SSR đổi giờ, SSG đứng yên, streaming hiện từng phần.</p>
        <Link href="/demos" className="mt-6 inline-block rounded-md bg-white px-7 py-3 font-semibold text-black hover:bg-[#ccc]">Mở các demo →</Link>
      </div>
    </>
  );
}
