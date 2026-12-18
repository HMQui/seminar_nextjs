export default function Note({ what, observe }: { what: string; observe: string }) {
  return (
    <div className="my-6 grid gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:grid-cols-2">
      <p><b className="text-violet-300">Khái niệm</b><br /><span className="text-zinc-300">{what}</span></p>
      <p><b className="text-cyan-300">Cách quan sát</b><br /><span className="text-zinc-300">{observe}</span></p>
    </div>
  );
}
