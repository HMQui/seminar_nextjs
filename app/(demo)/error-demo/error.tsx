"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded border border-red-400 bg-red-500/10 p-4">
      <p className="mb-2">error.tsx đã bắt lỗi. Phần còn lại của trang (menu) vẫn hoạt động.</p>
      <button onClick={reset} className="rounded bg-[#e5484d] px-4 py-1 text-white">Thử lại</button>
    </div>
  );
}
