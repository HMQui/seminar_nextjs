import type { Metadata } from "next";
import Link from "next/link";
import Note from "@/components/Note";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Posts" };
export const dynamic = "force-dynamic"; // so loading.tsx is visible on every visit

export default async function Page() {
  const posts = await getPosts();
  return (
    <>
      <h1 className="text-3xl font-semibold">Dynamic route và data fetching</h1>
      <Note what="Server Component dùng await trực tiếp để lấy dữ liệu; loading.tsx là giao diện chờ tự động." observe="Bấm vào trang này từ menu: thấy skeleton khoảng 1 giây rồi mới có danh sách. Bấm vào một bài để xem route /posts/[id]." />
      <ul className="list-disc space-y-2 pl-6">
        {posts.map((p) => (
          <li key={p.id}>
            <Link href={`/posts/${p.id}`} className="text-[#52a8ff] hover:underline">{p.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
