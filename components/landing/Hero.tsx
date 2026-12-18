import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-24 lg:grid-cols-2">
      <div className="fade-up">
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          Seminar · React Framework
        </span>
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
          Web nhanh hơn,<br /><span className="grad-text">code ít hơn.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-zinc-400">
          Next.js là framework xây trên React: có sẵn routing, render phía server, tối ưu ảnh và font, và deploy.
          Bạn viết component, phần còn lại framework lo.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#why" className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-violet-200">Bắt đầu khám phá</Link>
          <Link href="/demos" className="rounded-full border border-white/20 px-6 py-3 font-semibold transition hover:bg-white/10">Xem demo trực tiếp →</Link>
        </div>
        <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 text-sm">
          {[["5", "kiểu render"], ["0", "cấu hình routing"], ["1", "framework"]].map(([n, l]) => (
            <div key={l}><dt className="text-3xl font-bold">{n}</dt><dd className="text-zinc-500">{l}</dd></div>
          ))}
        </dl>
      </div>

      <div className="fade-up rounded-2xl border border-white/10 bg-black/50 shadow-2xl shadow-violet-900/30" style={{ animationDelay: ".15s" }}>
        <div className="flex gap-2 border-b border-white/10 px-4 py-3">
          <i className="h-3 w-3 rounded-full bg-red-400" /><i className="h-3 w-3 rounded-full bg-yellow-400" /><i className="h-3 w-3 rounded-full bg-green-400" />
          <span className="ml-3 font-mono text-xs text-zinc-500">app/posts/page.tsx</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-sm leading-7"><code>
<span className="text-violet-400">export default async function</span> <span className="text-cyan-300">Page</span>() {"{"}{"\n"}
{"  "}<span className="text-violet-400">const</span> posts = <span className="text-violet-400">await</span> db.posts.<span className="text-cyan-300">findMany</span>();{"\n\n"}
{"  "}<span className="text-violet-400">return</span> ({"\n"}
{"    "}&lt;<span className="text-pink-300">ul</span>&gt;{"\n"}
{"      "}{"{"}posts.<span className="text-cyan-300">map</span>(p =&gt; &lt;<span className="text-pink-300">li</span>&gt;{"{"}p.title{"}"}&lt;/<span className="text-pink-300">li</span>&gt;){"}"}{"\n"}
{"    "}&lt;/<span className="text-pink-300">ul</span>&gt;{"\n"}
{"  "});{"\n"}
{"}"}<span className="caret text-white">▍</span>
        </code></pre>
        <p className="border-t border-white/10 px-5 py-3 text-xs text-zinc-500">
          Chạy trên server, đọc dữ liệu trực tiếp, không cần API và không gửi JS nào của đoạn này xuống trình duyệt.
        </p>
      </div>
    </section>
  );
}
