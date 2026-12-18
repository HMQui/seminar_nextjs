# Seminar: Tìm hiểu Next.js

Mục tiêu: giới thiệu Next.js (App Router) cho người đã biết React. Mỗi khái niệm có một trang demo chạy được, để người nghe thấy sự khác biệt ngay trên màn hình.

- Thời lượng đề xuất: 30–40 phút (25 phút nói, 10 phút demo, 5 phút hỏi đáp)
- Đối tượng: sinh viên/dev biết HTML, JS, React cơ bản
- Phiên bản: Next.js 15+ (App Router), React 19, TypeScript, Tailwind

---

## PHẦN A. DOC (nội dung thuyết trình)

### 1. Vấn đề: React thuần (CSR) thiếu gì?
- Trình duyệt tải HTML rỗng, rồi tải JS, rồi mới render. Kết quả là chậm lần đầu và SEO kém.
- Tự ghép router, bundler, tối ưu ảnh, gọi API, v.v. Mỗi dự án một kiểu.
- **Next.js = React framework**: có sẵn routing, render phía server, tối ưu và deploy.

### 2. Các chế độ render (phần cốt lõi)
| Chế độ | HTML được tạo khi nào | Dùng cho |
|---|---|---|
| CSR | Trình duyệt, lúc chạy | Dashboard sau đăng nhập |
| SSG (static) | Lúc build | Blog, trang giới thiệu |
| SSR (dynamic) | Mỗi request | Dữ liệu theo user, luôn mới |
| ISR | Build, rồi làm mới theo chu kỳ | Tin tức, sản phẩm |
| Streaming/Suspense | Gửi từng phần | Trang có phần chậm |

### 3. App Router
- Routing theo thư mục: `app/about/page.tsx` ứng với `/about`
- `layout.tsx` (giữ nguyên khi chuyển trang), `loading.tsx`, `error.tsx`, `not-found.tsx`
- Dynamic route `[slug]`, route group `(group)`, API `route.ts`

### 4. Server Component và Client Component
- Mặc định mọi component là **Server Component**: chạy trên server, không gửi JS của nó xuống trình duyệt, có thể `await` dữ liệu trực tiếp.
- Thêm `"use client"` khi cần state, effect hoặc sự kiện.
- Quy tắc: giữ `"use client"` ở lá (leaf) của cây component càng nhỏ càng tốt.

### 5. Lấy dữ liệu và cache
- `async` Server Component gọi `fetch` hoặc DB trực tiếp
- Cache và revalidate: `revalidate`, `revalidatePath`, `revalidateTag`
- Lưu ý: hành vi cache mặc định đã đổi giữa các phiên bản. Kiểm tra docs bản đang dùng trước khi demo.

### 6. Server Actions
- Hàm `"use server"` gọi từ form, không cần tự viết API route
- Kết hợp `useActionState`, `useFormStatus`

### 7. Tối ưu có sẵn
- `next/image` (lazy, resize, WebP/AVIF), `next/font` (không giật chữ), `next/link` (prefetch), Metadata API (SEO)

### 8. Middleware và deploy
- `middleware.ts` (hoặc `proxy.ts` ở bản mới): redirect, auth, đa ngôn ngữ
- Deploy: Vercel (dễ nhất), hoặc Docker / `next start`

### 9. Khi nào KHÔNG nên dùng
- App thuần client, không cần SEO (Vite + React là đủ)
- Backend nặng: nên tách backend riêng
- Lock-in: một số tính năng chạy tốt nhất trên Vercel

### 10. Kết luận và Q&A
Nhắc lại: *Next.js = React + routing + render linh hoạt + tối ưu sẵn.*

### Dàn slide gợi ý (12–14 slide)
1 Tiêu đề · 2 Vấn đề của CSR · 3 Next.js là gì · 4 Bảng render modes · 5 App Router · 6 Server vs Client · 7 Data fetching/cache · 8 Server Actions · 9 Tối ưu · 10 **Demo** · 11 Khi nào dùng / không dùng · 12 Tài liệu tham khảo · 13 Q&A

---

## PHẦN B. SPEC WEB DEMO

### B1. Mục đích
Một web nhỏ, mỗi trang minh hoạ một khái niệm ở Phần A. Web này là công cụ để giới thiệu công nghệ, nên không cần đẹp hay nhiều tính năng.

### B2. Stack
Next.js (App Router), TypeScript, Tailwind CSS. Không dùng DB (dùng dữ liệu giả trong file, hoặc API công khai như `https://jsonplaceholder.typicode.com`). Không cần đăng nhập.

### B3. Cấu trúc trang

| Route | Minh hoạ | Cách làm | Thấy gì khi demo |
|---|---|---|---|
| `/` | Trang chủ | SSG | Danh sách link tới các demo, kèm một câu mô tả |
| `/rendering/ssg` | SSG | Không dùng dữ liệu động | Hiện thời điểm build, F5 không đổi |
| `/rendering/ssr` | SSR | `export const dynamic = 'force-dynamic'` | Hiện giờ server, F5 là đổi |
| `/rendering/isr` | ISR | `export const revalidate = 10` | Giờ chỉ đổi sau tối đa 10 giây |
| `/rendering/csr` | CSR | `"use client"` + `useEffect` fetch | Thấy "Loading…" trước khi có dữ liệu |
| `/components` | Server vs Client | 1 Server Component (đọc dữ liệu) + 1 Client Component (nút đếm) | Mở tab Network/Sources: JS của client component có, của server component không có |
| `/posts` và `/posts/[id]` | Dynamic route + fetch trong Server Component | Gọi `jsonplaceholder` | URL động, `loading.tsx` hiện skeleton |
| `/streaming` | Suspense | 2 khối, một khối `await` giả 3 giây | Khối nhanh hiện trước, khối chậm hiện sau |
| `/actions` | Server Action | Form thêm "ghi chú" vào mảng trong bộ nhớ, rồi `revalidatePath` | Gửi form không viết API, danh sách cập nhật |
| `/optimize` | `next/image`, `next/font` | Cạnh nhau: `<img>` thường và `<Image>` | So sánh kích thước ảnh trong Network |
| `/api/hello` | Route Handler | `route.ts` trả JSON | Mở URL thấy JSON |
| `not-found.tsx`, `error.tsx` | Xử lý lỗi | Một nút gây lỗi có chủ đích | Trang lỗi tuỳ biến |

### B4. Yêu cầu chung
- Layout dùng chung: thanh điều hướng liên kết tới tất cả demo (bằng `next/link`).
- Mỗi trang demo có một khung nhỏ "**Khái niệm này là gì**" (2–3 dòng) và "**Cách quan sát**" (ví dụ: "F5 vài lần, xem giờ có đổi không"). Khung này giúp người nghe tự hiểu.
- Giao diện cơ bản, chữ to, đủ đọc khi chiếu máy chiếu.
- Trang nào cũng tự giải thích được, kể cả khi bạn không đứng cạnh.
- `metadata` (title, description) cho từng trang, để demo luôn phần SEO.

### B5. Tiêu chí hoàn thành
- [ ] `npm run build` thành công, không lỗi TypeScript
- [ ] Chạy **bản build** (`npm run build && npm start`) để demo, không chạy `dev`. Hành vi SSG/ISR chỉ đúng ở bản build.
- [ ] Mỗi trang ở B3 chạy đúng hành vi mô tả cột "Thấy gì khi demo"
- [ ] Không có API key hay dữ liệu nhạy cảm trong repo
- [ ] Có `README.md` ghi cách cài và chạy (3 lệnh)
- [ ] Có bản dự phòng offline: dữ liệu giả để demo không phụ thuộc mạng ở lớp học

### B6. Ngoài phạm vi (không làm)
Đăng nhập, database thật, test tự động, i18n, dark mode, animation, CMS.

---

## PHẦN C. KẾ HOẠCH CÔNG VIỆC

| # | Việc | Ước lượng |
|---|---|---|
| 1 | Đọc docs chính thức của Next.js (mục Learn + App Router), ghi chú phiên bản | 3 giờ |
| 2 | Tạo project: `npx create-next-app@latest` (TS, Tailwind, App Router) | 0.5 giờ |
| 3 | Làm layout + trang chủ + 4 trang rendering | 2 giờ |
| 4 | Làm `/components`, `/posts`, `/streaming` | 3 giờ |
| 5 | Làm `/actions`, `/optimize`, `/api/hello`, trang lỗi | 2 giờ |
| 6 | Viết slide theo dàn ở Phần A | 3 giờ |
| 7 | Tập thuyết trình + chạy thử demo trên máy sẽ dùng | 2 giờ |

Tổng: khoảng 15 giờ, chia 3–4 buổi.

### Rủi ro
- **Hành vi cache đổi theo phiên bản**: kiểm tra từng demo trên đúng phiên bản bạn cài.
- **Mạng hỏng khi demo**: dùng dữ liệu giả trong file làm dự phòng.
- **Demo ISR chậm**: đặt `revalidate` ngắn (10 giây) và chuẩn bị lời dẫn trong lúc chờ.
- **Quá nhiều nội dung**: nếu thiếu thời gian, bỏ mục 8 (Middleware) và `/optimize` trước.

## Tài liệu tham khảo
- https://nextjs.org/docs
- https://nextjs.org/learn
- https://react.dev (Server Components)
