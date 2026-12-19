export default function Section({ id, eyebrow, title, intro, children }: {
  id: string; eyebrow: string; title: string; intro?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-28">
      <p className="mb-3 font-mono text-sm uppercase tracking-widest text-neutral-500">{eyebrow}</p>
      <h2 className="grad-text max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-5xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-lg text-neutral-400">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
