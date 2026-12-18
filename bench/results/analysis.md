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
