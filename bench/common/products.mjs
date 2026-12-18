// Single source of the benchmark data. bench/next/lib/products.js is a copy: keep both identical.
export const products = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Sản phẩm ${i + 1}`,
  price: ((i * 37) % 90 + 10) * 1000,
  desc: `Mô tả ngắn cho sản phẩm số ${i + 1}: chất lượng ổn định, giao hàng nhanh, bảo hành 12 tháng.`,
}));
export const css = "body{font-family:system-ui,sans-serif;margin:0;padding:24px;background:#fafafa;color:#222}h1{margin:0 0 16px}ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}li{background:#fff;border:1px solid #ddd;border-radius:8px;padding:12px}h2{font-size:16px;margin:0 0 6px}p{margin:0 0 8px;font-size:14px;color:#555}b{color:#0a6}";
export const title = "Danh sách sản phẩm";
export const description = "Trang danh sách 50 sản phẩm dùng để đo hiệu năng giữa các cách render.";
