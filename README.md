# Next.js Demo (seminar)

Mỗi trang minh hoạ một khái niệm của Next.js. Xem `SPEC.md` để biết nội dung seminar và spec.

```bash
npm install
npm run build
npm start        # http://localhost:3000
```

Phải demo bằng bản build (`npm start`), không dùng `npm run dev`: SSG và ISR chỉ đúng ở bản build.
Dữ liệu là dữ liệu giả trong `lib/posts.ts`, không cần mạng khi chạy. Font Geist được tải từ Google lúc build, nên lần build đầu cần mạng.

## Benchmark

`bench/` so sánh HTML tĩnh, React SPA (Vite), Next.js SSG và SSR trên cùng một trang. Báo cáo: `bench/REPORT.md`.
Chạy lại: `cd bench && npm install && npm run build && npm run run && npm run report` (mất khoảng 7 phút).
