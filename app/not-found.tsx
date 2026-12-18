import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-6 pt-16">
      <h1 className="text-3xl font-bold">404: không tìm thấy trang</h1>
      <p className="mt-2">Đây là not-found.tsx tuỳ biến. <Link href="/" className="text-sky-400 underline">Về trang chủ</Link></p>
    </div>
  );
}
