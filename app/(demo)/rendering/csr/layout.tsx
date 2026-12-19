import type { Metadata } from "next";

// page.tsx is a Client Component, so its metadata has to live here.
export const metadata: Metadata = { title: "CSR" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
