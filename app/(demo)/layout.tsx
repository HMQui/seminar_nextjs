export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-4xl px-6 pt-16 text-lg [&_h1]:tracking-tight">{children}</main>;
}
