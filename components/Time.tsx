export default function Time({ label }: { label: string }) {
  return (
    <p className="text-3xl font-mono">
      {label}: {new Date().toLocaleTimeString("vi-VN")}
    </p>
  );
}
