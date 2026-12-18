import { getProducts } from "../../lib/products";

export const dynamic = "force-dynamic";

export default async function Page() {
  const products = await getProducts();
  return (
    <main>
      <h1>Danh sách sản phẩm</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}><h2>{p.name}</h2><p>{p.desc}</p><b>{p.price.toLocaleString("vi-VN")}đ</b></li>
        ))}
      </ul>
    </main>
  );
}
