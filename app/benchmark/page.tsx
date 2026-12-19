import type { Metadata } from "next";
import data from "../../bench/results/results.json";

export const metadata: Metadata = { title: "Số đo thực tế" };

const R = data.results;

function Bars({ title, unit, values, note }: { title: string; unit: string; values: number[]; note: string }) {
  const max = Math.max(...values);
  return (
    <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mb-4 text-sm text-neutral-500">{note}</p>
      <ul className="space-y-3">
        {R.map((r, i) => (
          <li key={r.id}>
            <div className="mb-1 flex justify-between text-sm"><span>{r.id} · {r.name}</span><b className="tabular-nums">{Math.round(values[i])} {unit}</b></div>
            <div className="h-3 rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#0070f3] to-[#52a8ff]" style={{ width: `${Math.max(values[i] / max, 0.01) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-20">
      <h1 className="text-5xl font-semibold tracking-tight">Số đo <span className="grad-text">thực tế</span></h1>
      <p className="mt-4 max-w-3xl text-lg text-neutral-400">
        Cùng một trang 50 sản phẩm, làm bốn cách: HTML tĩnh, React SPA, Next.js SSG, Next.js SSR. Đo bằng Lighthouse ({data.runs} lần, lấy trung vị) và autocannon. Chi tiết phương pháp và kết luận trong <code className="text-[#52a8ff]">bench/REPORT.md</code>.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Bars title="Thời gian hiện nội dung chính (LCP)" unit="ms" values={R.map((r) => r.lcp)} note="Càng thấp càng tốt" />
        <Bars title="JS tải về" unit="KB" values={R.map((r) => r.scriptKB)} note="Càng thấp càng tốt" />
        <Bars title="Số request chịu được mỗi giây" unit="rps" values={R.map((r) => r.rps)} note="100 kết nối, càng cao càng tốt. SSR thấp vì backend giả chậm 500 ms" />
        <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
          <h2 className="text-xl font-bold">Nội dung có trong HTML thô?</h2>
          <p className="mb-4 text-sm text-neutral-500">Thứ mà trình thu thập đơn giản nhìn thấy (không chạy JS)</p>
          <ul className="space-y-3">
            {R.map((r) => (
              <li key={r.id} className="flex justify-between"><span>{r.id} · {r.name}</span>
                <b className={r.htmlHasContent ? "text-emerald-300" : "text-rose-300"}>{r.htmlHasContent ? "Có" : "Không"}</b></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-8 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 text-neutral-300">
        <b>Đọc đúng:</b> HTML tĩnh thắng về tốc độ thuần, SSR không nhanh hơn SPA khi backend chậm. Next.js đáng dùng khi cần SEO và tương tác cùng lúc. Đo trên localhost với mạng giả lập, chỉ so sánh tương đối.
      </p>
    </div>
  );
}
