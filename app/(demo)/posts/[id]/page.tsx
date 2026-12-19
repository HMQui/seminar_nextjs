import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/posts";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(Number((await params).id));
  return { title: post?.title ?? "Không tìm thấy" };
}

export default async function Page({ params }: Props) {
  const post = await getPost(Number((await params).id));
  if (!post) notFound();
  return (
    <>
      <h1 className="text-3xl font-semibold">{post.title}</h1>
      <p className="mt-4">{post.body}</p>
    </>
  );
}
