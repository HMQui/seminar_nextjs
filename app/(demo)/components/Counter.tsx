"use client";

import { useState } from "react";

export default function Counter() {
  const [n, setN] = useState(0);
  return (
    <button onClick={() => setN(n + 1)} className="rounded bg-[#ededed] px-4 py-2 text-black hover:bg-[#ccc]">
      Client Component: đã bấm {n} lần
    </button>
  );
}
