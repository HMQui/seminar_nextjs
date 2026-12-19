import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-6 pt-20 text-center">
        <p aria-hidden className="outline-word select-none text-[22vw] font-semibold leading-none tracking-[-0.06em] lg:text-[240px]">NEXT</p>
        <div className="fade-up -mt-[6vw] lg:-mt-[64px]">
          <span className="rounded-full border border-white/15 bg-black px-3 py-1 font-mono text-xs text-neutral-400">
            Seminar · React Framework
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.06em] md:text-7xl">
            Web nhanh hơn,<br /><span className="grad-text">code ít hơn.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400 md:text-xl">
            Next.js là framework xây trên React: có sẵn routing, render phía server, tối ưu ảnh và font, và deploy.
            Bạn viết <b className="font-medium text-[#ededed]">component</b>, phần còn lại framework lo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="#why" className="rounded-md bg-white px-6 py-3 font-medium text-black transition hover:bg-[#ccc]">Bắt đầu khám phá</Link>
            <Link href="/demos" className="rounded-md border border-white/20 bg-black px-6 py-3 font-medium transition hover:bg-[#111]">Xem demo trực tiếp →</Link>
          </div>
          <dl className="mx-auto mt-12 grid max-w-md grid-cols-3 gap-6 text-sm">
            {[["5", "kiểu render"], ["0", "cấu hình routing"], ["1", "framework"]].map(([n, l]) => (
              <div key={l}><dt className="text-3xl font-semibold tracking-tight">{n}</dt><dd className="text-neutral-500">{l}</dd></div>
            ))}
          </dl>
        </div>

        <div className="fade-up mx-auto mt-16 max-w-3xl overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] text-left" style={{ animationDelay: ".15s" }}>
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <i className="h-3 w-3 rounded-full bg-[#333]" /><i className="h-3 w-3 rounded-full bg-[#333]" /><i className="h-3 w-3 rounded-full bg-[#333]" />
            <span className="ml-3 font-mono text-xs text-neutral-500">app/posts/page.tsx</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-sm leading-7"><code>
<span className="text-[#f75f8f]">export default async function</span> <span className="text-[#c472fb]">Page</span>() {"{"}{"\n"}
{"  "}<span className="text-[#f75f8f]">const</span> posts = <span className="text-[#f75f8f]">await</span> db.posts.<span className="text-[#c472fb]">findMany</span>();{"\n\n"}
{"  "}<span className="text-[#f75f8f]">return</span> ({"\n"}
{"    "}&lt;<span className="text-[#52a8ff]">ul</span>&gt;{"\n"}
{"      "}{"{"}posts.<span className="text-[#c472fb]">map</span>(p =&gt; &lt;<span className="text-[#52a8ff]">li</span>&gt;{"{"}p.title{"}"}&lt;/<span className="text-[#52a8ff]">li</span>&gt;){"}"}{"\n"}
{"    "}&lt;/<span className="text-[#52a8ff]">ul</span>&gt;{"\n"}
{"  "});{"\n"}
{"}"}<span className="caret text-white">▍</span>
          </code></pre>
          <p className="border-t border-white/10 px-5 py-3 text-xs text-neutral-500">
            Chạy trên server, đọc dữ liệu trực tiếp, không cần API và không gửi JS nào của đoạn này xuống trình duyệt.
          </p>
        </div>
      </div>
    </section>
  );
}
