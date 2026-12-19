"use client";

import { useState } from "react";

export default function Bomb() {
  const [boom, setBoom] = useState(false);
  if (boom) throw new Error("Lỗi có chủ đích để demo");
  return <button onClick={() => setBoom(true)} className="rounded bg-[#e5484d] px-4 py-2 text-white">Gây lỗi</button>;
}
