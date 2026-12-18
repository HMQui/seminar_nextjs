import { css } from "../lib/products";

export const metadata = {
  title: "Danh sách sản phẩm",
  description: "Trang danh sách 50 sản phẩm dùng để đo hiệu năng giữa các cách render.",
};

export default function Layout({ children }) {
  return (
    <html lang="vi">
      <head><style dangerouslySetInnerHTML={{ __html: css }} /></head>
      <body>{children}</body>
    </html>
  );
}
