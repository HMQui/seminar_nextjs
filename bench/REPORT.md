# Báo cáo đo đạc: HTML tĩnh vs React SPA vs Next.js

Ngày đo: 2026-12-18 · Số lần đo mỗi bản: 5 (lấy số trung vị) · Thời gian tải đồng thời: 10 giây

## 1. Mục tiêu

Trả lời câu hỏi: với **cùng một nội dung**, mỗi cách xây web cho kết quả thế nào, để rút ra khi nào nên dùng cái nào.

## 2. Bốn đối tượng được so sánh

Cùng một trang "Danh sách sản phẩm" gồm 50 sản phẩm, cùng HTML, cùng CSS, cùng metadata (title, description, viewport). Dữ liệu giả có độ trễ backend **500 ms**.

| Mã | Đối tượng | Cách tạo nội dung | URL đo |
|---|---|---|---|
| A | HTML tĩnh | Dữ liệu được ghi sẵn vào file HTML lúc build | /a/ |
| B | React SPA (Vite) | HTML rỗng, trình duyệt tải JS rồi gọi API (500 ms) và vẽ | /b/ |
| C | Next.js SSG | HTML tạo một lần lúc build (chờ 500 ms ở lúc build, không phải lúc người dùng truy cập) | /ssg |
| D | Next.js SSR | Server chờ 500 ms rồi tạo HTML ở mỗi request | /ssr |

Mã nguồn nằm trong thư mục `bench/`. Chạy lại: `cd bench && npm install && npm run build && npm run run && npm run report`.

## 3. Phương pháp đo

- **Công cụ:** Lighthouse 13.9.0 (hiệu năng, SEO) và autocannon (tải đồng thời).
- **Bản chạy:** bản build production của cả bốn bản. Không dùng chế độ dev.
- **Giả lập mạng và CPU:** phương thức `devtools` (áp dụng thật trên trình duyệt), độ trễ 165 ms, tải xuống 9000 Kbps, tải lên 1500 Kbps, CPU chậm 4 lần. Tương đương mức "Fast 4G" của DevTools, thiết bị mobile.
- **Lặp lại:** 5 lần, chạy xen kẽ giữa các bản (A, B, C, D, A, B, …) để sai lệch theo thời gian ảnh hưởng đều. Bảng báo cáo trung vị.
- **Tải đồng thời:** 100 kết nối trong 10 giây vào từng URL (chỉ phần trang, không tính ảnh/JS phụ).
- **Nội dung có trong HTML thô:** tải trang bằng `curl` (không chạy JS) và tìm "Sản phẩm 50". Đây là điều trình thu thập dữ liệu đơn giản nhìn thấy.
- Cả hai server đều nén gzip.

### Môi trường

| Mục | Giá trị |
|---|---|
| Hệ điều hành | Windows_NT 10.0.26300 |
| CPU | 12th Gen Intel(R) Core(TM) i5-12450H (12 luồng) |
| RAM | 16 GB |
| Node.js | v24.12.0 |
| Trình duyệt | Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/158.0.0.0 Safari/537.36 |

Máy vừa chạy server, trình duyệt và công cụ đo cùng lúc, nên số tuyệt đối chỉ có ý nghĩa để so sánh **tương đối** giữa các bản.

## 4. Kết quả

### 4.1. Tốc độ tải trang (Lighthouse, trung vị)

| Bản | FCP | LCP | TBT | Điểm Performance |
|---|---|---|---|---|
| **A** HTML tĩnh | 308 ms | 308 ms | 0 ms | 100 |
| **B** React SPA (Vite, CSR) | 585 ms | 585 ms | 0 ms | 100 |
| **C** Next.js SSG | 335 ms | 335 ms | 110 ms | 99 |
| **D** Next.js SSR | 669 ms | 669 ms | 93 ms | 99 |

FCP = lúc hiện nội dung đầu tiên. LCP = lúc hiện nội dung chính. TBT = thời gian luồng chính bị chặn (càng thấp càng tốt).

Độ dao động LCP giữa 5 lần đo (ms):

| Bản | Các lần đo |
|---|---|
| **A** HTML tĩnh | 344, 304, 306, 320, 308 |
| **B** React SPA (Vite, CSR) | 577, 585, 579, 637, 638 |
| **C** Next.js SSG | 316, 357, 335, 310, 335 |
| **D** Next.js SSR | 660, 673, 687, 669, 667 |

### 4.2. Dung lượng tải về

| Bản | JS | Tổng | Số request |
|---|---|---|---|
| **A** HTML tĩnh | 0.0 KB | 1.3 KB | 1 |
| **B** React SPA (Vite, CSR) | 68.1 KB | 69.7 KB | 3 |
| **C** Next.js SSG | 135.6 KB | 139.7 KB | 6 |
| **D** Next.js SSR | 135.6 KB | 139.9 KB | 6 |

### 4.3. SEO và nội dung trong HTML thô

| Bản | Điểm SEO | HTML thô có nội dung? | Dung lượng HTML thô |
|---|---|---|---|
| **A** HTML tĩnh | 100 | Có | 8.9 KB |
| **B** React SPA (Vite, CSR) | 100 | **Không** | 0.8 KB |
| **C** Next.js SSG | 100 | Có | 29.9 KB |
| **D** Next.js SSR | 100 | Có | 29.6 KB |

### 4.4. Chịu tải (100 kết nối, 10 giây)

| Bản | Request/giây | Độ trễ p50 | Độ trễ p99 | Lỗi |
|---|---|---|---|---|
| **A** HTML tĩnh | 1551 | 57 ms | 261 ms | 0 |
| **B** React SPA (Vite, CSR) | 1787 | 55 ms | 88 ms | 0 |
| **C** Next.js SSG | 1706 | 52 ms | 117 ms | 0 |
| **D** Next.js SSR | 184 | 522 ms | 741 ms | 0 |

Bản B chỉ đo phần vỏ HTML tĩnh. Chi phí lấy dữ liệu của B nằm ở API riêng (cũng có độ trễ 500 ms), không nằm trong số này.

### 4.5. Công sức phát triển

| Bản | Số file tự viết | Số dòng | Thư viện chạy thật (npm) |
|---|---|---|---|
| **A** HTML tĩnh | 1 | 11 | 0 |
| **B** React SPA (Vite, CSR) | 3 | 30 | 2 |
| **C** Next.js SSG | 3 | 47 | 3 |
| **D** Next.js SSR | 3 | 47 | 3 |

Chỉ là thước đo thô: đếm các file đã viết cho trang này, không tính file cấu hình do công cụ sinh ra.

## 5. Phân tích và kết luận

### 5.1. Những điều số liệu cho thấy

1. **HTML tĩnh (A) nhanh nhất và nhẹ nhất:** LCP ~308 ms, 1,3 KB tải về, không có JS. Không có cách render nào thắng được file tĩnh khi nội dung không đổi.
2. **Next.js SSG (C) gần bằng A về tốc độ** (LCP ~335 ms, chênh khoảng 27 ms, trong phạm vi dao động giữa các lần đo), nhưng **phải trả giá bằng JS:** 135,6 KB so với 0 KB, và TBT 110 ms so với 0 ms. Đây là chi phí của việc trang vẫn là ứng dụng React có thể tương tác. Với trang chỉ để đọc, phần JS này không mang lại gì.
3. **React SPA (B) chậm hơn A và C rõ rệt:** LCP ~585 ms, gần gấp đôi. Nguyên nhân là phải đi tuần tự: tải HTML rỗng → tải JS → gọi API → mới vẽ. B nhẹ hơn Next.js về JS (68,1 KB so với 135,6 KB).
4. **HTML thô của B không có nội dung** (0,8 KB, không chứa "Sản phẩm 50"). A, C, D đều có nội dung sẵn trong HTML. Điểm SEO của Lighthouse vẫn là 100 cho cả B, vì bài kiểm tra này không xét nội dung có nằm trong HTML thô hay không. Vì vậy điểm SEO 100 **không** chứng minh B tốt cho SEO. Công cụ tìm kiếm hiện đại có chạy JS, nhưng trình thu thập đơn giản, bản xem trước khi chia sẻ liên kết và một số công cụ AI thì không.
5. **Next.js SSR (D) chậm nhất trong bài đo này** (LCP ~669 ms, chậm hơn cả B) vì server phải chờ backend 500 ms trước khi gửi bất cứ nội dung nào. Chịu tải cũng chỉ đạt 184 request/giây so với ~1.500–1.800 của A, B, C: với mỗi request tốn 500 ms thì 100 kết nối chỉ tối đa khoảng 200 request/giây. SSR **không tự động nhanh hơn CSR** khi backend chậm. Lợi thế của SSR là nội dung có sẵn trong HTML và dữ liệu luôn mới, không phải tốc độ.
6. **Trang này quá nhẹ để Lighthouse phân biệt:** điểm Performance của cả bốn bản đều 99–100. Chênh lệch nằm ở các chỉ số chi tiết (LCP, TBT, KB), không nằm ở điểm tổng.
7. **Công sức:** A ít nhất (1 file, 11 dòng, 0 thư viện); Next.js nhiều dòng hơn (47) nhưng nhiều chỗ trong đó là cấu hình layout và metadata mà A, B tự viết trong HTML.

### 5.2. Next.js đáng giá ở đâu khi chính bài đo này không cho nó thắng?

Bài đo chỉ có một trang chỉ-để-đọc, nên không đo được những gì Next.js làm tốt nhất:
- Trang có **nhiều phần tương tác** nhưng vẫn cần SEO, nơi A không đủ và B thiếu nội dung trong HTML.
- Trang có **dữ liệu thay đổi**, dùng ISR hoặc streaming để vừa nhanh vừa mới. Chưa đo trong báo cáo này.
- **Một dự án chung** cho giao diện và API, đỡ phải ghép công cụ.

Các điểm trên là lập luận, chưa được xác nhận bằng số liệu trong báo cáo này.

### 5.3. Khi nào dùng cái nào

| Tình huống | Nên chọn | Lý do (dựa trên số đo ở trên) |
|---|---|---|
| Trang giới thiệu, landing, tài liệu, nội dung ít đổi, ít hoặc không tương tác | **HTML tĩnh** (hoặc trình tạo trang tĩnh) | Nhanh nhất, 0 KB JS, không cần runtime |
| Công cụ nội bộ, dashboard sau đăng nhập, không cần SEO | **React SPA (Vite)** | Ít JS hơn Next.js (68 KB so với 136 KB), đơn giản, deploy chỉ là file tĩnh. Chấp nhận nội dung không có trong HTML thô |
| Web công khai cần SEO **và** nhiều tương tác (bán hàng, blog có bình luận, sản phẩm) | **Next.js (SSG/ISR)** | Nội dung có sẵn trong HTML như A, tốc độ gần A (C ≈ A + ~30 ms), vẫn có React cho tương tác |
| Trang theo người dùng, dữ liệu luôn mới và vẫn cần SEO | **Next.js SSR** (kèm Suspense/streaming và cache) | Cần server mỗi request. Chấp nhận chi phí: ở đây chỉ đạt ~184 request/giây vì backend chậm. Nên cache và stream để giảm |
| Đội nhỏ cần giao diện và API trong một dự án | **Next.js** | Một codebase, routing và render có sẵn |

Quy tắc ngắn gọn khi chọn:
1. Nội dung không đổi và không cần tương tác → **HTML tĩnh**.
2. Không cần SEO, chỉ cần app → **React SPA**.
3. Cần SEO và tương tác → **Next.js**, ưu tiên SSG/ISR trước, chỉ dùng SSR khi thật sự cần dữ liệu theo từng request.
4. Cần SSR → đo độ trễ backend trước, vì nó quyết định thời gian người dùng chờ.

### 5.4. Lưu ý khi trình bày

- Nói thẳng rằng A thắng về tốc độ thuần. Chính điều đó làm phần "khi nào không cần Next.js" có sức thuyết phục.
- Dùng bảng 5.3 làm slide cuối. Đây là kết luận, và nó dựa trên số đo chứ không phải ý kiến.
- Nếu bị hỏi "SSR có nhanh hơn CSR không?", câu trả lời trung thực từ số đo này là: **không nhất thiết**, phụ thuộc backend.


## 6. Hạn chế của phép đo

- Chạy trên localhost, một máy. Mạng và CPU là giả lập, không phải thiết bị thật.
- Trang đơn giản (chỉ chữ, không ảnh, không tương tác). Trang thật có nhiều JS hơn sẽ làm tăng chênh lệch giữa bản có và không có JS.
- Độ trễ backend 500 ms là con số giả định. Cache, CDN và vị trí server thật sẽ thay đổi kết quả của B và D.
- Độ trễ mạng giả lập của Chrome là mức sàn, không cộng dồn: một request không thể về sớm hơn mức này, nhưng độ chờ của server chồng lên chứ không cộng thêm vào. Vì vậy độ trễ 500 ms của backend được phản ánh đúng khi lớn hơn mức sàn (165 ms ở đây). Mức sàn 562 ms (Slow 4G) đã thử và nuốt mất độ trễ này, nên không dùng.
- Chênh lệch nhỏ (vài chục ms) nằm trong sai số, không nên diễn giải.
- Phiên bản có thể ảnh hưởng: kết quả áp dụng cho Next.js 16.5.3, React 19, Vite 7.
