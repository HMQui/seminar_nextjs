import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState(null);
  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setProducts);
  }, []);
  return (
    <main>
      <h1>Danh sách sản phẩm</h1>
      {!products ? <p>Đang tải…</p> : (
        <ul>
          {products.map((p) => (
            <li key={p.id}><h2>{p.name}</h2><p>{p.desc}</p><b>{p.price.toLocaleString("vi-VN")}đ</b></li>
          ))}
        </ul>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
