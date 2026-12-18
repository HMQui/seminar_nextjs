// Local fake data: the demo must not depend on the network in the classroom.
export const posts = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  title: `Bài viết số ${i + 1}`,
  body: `Nội dung của bài viết ${i + 1}, được đọc trực tiếp trong Server Component.`,
}));

export async function getPosts() {
  await new Promise((r) => setTimeout(r, 1000)); // simulate a slow API
  return posts;
}

export async function getPost(id: number) {
  await new Promise((r) => setTimeout(r, 1000));
  return posts.find((p) => p.id === id);
}
