export default function Note({ what, observe }: { what: string; observe: string }) {
  return (
    <div className="my-6 grid gap-4 rounded-xl border border-white/10 bg-[#0a0a0a] p-5 md:grid-cols-2">
      <p><b className="text-[#52a8ff]">Khái niệm</b><br /><span className="text-neutral-300">{what}</span></p>
      <p><b className="text-[#52a8ff]">Cách quan sát</b><br /><span className="text-neutral-300">{observe}</span></p>
    </div>
  );
}
