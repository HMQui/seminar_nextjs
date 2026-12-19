# Lời thuyết trình

Tổng 25 slide, khoảng 33 phút gồm demo và hỏi đáp.

## Slide 1. Next.js

_Phút 0 đến 0.5_

Chào thầy và các bạn. Hôm nay nhóm em xin trình bày về đề tài Next.js, một framework xây trên React. Cuối bài em sẽ có demo nhỏ cho các nội dung đã trình bày.

**Bản ngắn:**

> Chào thầy và các bạn. Hôm nay nhóm em xin trình bày về đề tài Next.js, một framework được xây trên React. Cuối bài em sẽ demo các nội dung đã trình bày.

## Slide 2. Nội dung buổi hôm nay

_Phút 0.5 đến 1_

Bài của nhóm em gồm sáu phần: vấn đề của React thuần, các cách render, App Router, component và dữ liệu, công cụ có sẵn, cuối cùng là demo và kết luận.

**Bản ngắn:**

> Bài của nhóm em gồm sáu phần.
>
> Đầu tiên là vấn đề của React thuần. Tiếp theo là các cách render, tức trang được tạo ở đâu và lúc nào. Phần ba là App Router, cách tổ chức trang. Phần bốn là component và dữ liệu. Phần năm là các công cụ có sẵn. Cuối cùng là demo và kết luận.

# Phần 1. Vấn đề

## Slide 3. 1.1 React thuần: trình duyệt nhận được gì?

_Phút 1 đến 2_

Trước hết là vấn đề Next.js giải quyết. React thuần thường render theo kiểu CSR, viết tắt của Client-Side Rendering, nghĩa là vẽ giao diện ở trình duyệt. Máy chủ chỉ gửi một file HTML gần như rỗng.

Sau đó trình duyệt làm ba bước: tải file JavaScript, chạy React để vẽ khung, rồi gọi API trong useEffect để lấy dữ liệu.

Bước sau phải chờ bước trước, nên mạng chậm, máy yếu thì người dùng chờ lâu.

Ví dụ: mở trang sản phẩm bằng mạng yếu, ta thấy trắng màn hình, rồi vòng xoay, rồi mới thấy giá.

**Bản ngắn:**

> Trước hết là vấn đề Next.js giải quyết. React thuần render ở trình duyệt, gọi là CSR, viết tắt của Client-Side Rendering. Server chỉ gửi một file HTML gần như rỗng.
>
> Trình duyệt phải làm ba bước: tải JavaScript, chạy React để vẽ khung, rồi gọi API trong useEffect để lấy dữ liệu.
>
> Ba bước này nối tiếp nhau, nên mạng yếu hay máy yếu thì người dùng phải chờ lâu.

## Slide 4. 1.2 Hệ quả và những việc phải tự làm

_Phút 2 đến 3_

Cách làm trên kéo theo bốn hệ quả.

Một là lần mở đầu tiên chậm.

Hai là bất lợi cho SEO và xem trước liên kết, vì HTML ban đầu chưa có nội dung.

Ba là phải tự ghép công cụ như router, bundler, tối ưu ảnh, vì React chỉ lo giao diện.

Bốn là muốn giấu khóa API hay mật khẩu database thì phải dựng backend riêng.

Next.js giải quyết được vì nó có sẵn phần chạy trên server: HTML được tạo sẵn, công cụ đã có, và code trên server không bị gửi xuống trình duyệt.

**Bản ngắn:**

> Cách đó dẫn đến bốn hạn chế.
>
> Một là lần mở đầu tiên chậm.
>
> Hai là bất lợi cho SEO và xem trước liên kết, vì HTML ban đầu chưa có nội dung.
>
> Ba là React chỉ lo giao diện, router hay tối ưu ảnh phải tự ghép.
>
> Bốn là muốn giữ khóa bí mật thì phải dựng thêm backend.
>
> Next.js giải quyết được vì nó có sẵn phần chạy trên server và các công cụ cần thiết.

## Slide 5. 1.3 Next.js là gì?

_Phút 3 đến 4_

React là thư viện dựng giao diện, còn Next.js là framework dùng React. Ta vẫn viết component và hook như cũ, còn đường dẫn, cách render, lấy dữ liệu và tối ưu thì Next.js lo sẵn.

Điểm quan trọng là mỗi trang được chọn một cách render riêng. Ví dụ trang giới thiệu dùng SSG, trang đơn hàng dùng SSR.

Demo của nhóm em dùng Next.js 16 với App Router.

**Bản ngắn:**

> React là thư viện dựng giao diện, còn Next.js là framework dùng React. Ta vẫn viết component và hook như cũ, còn đường dẫn, cách render, lấy dữ liệu và tối ưu thì Next.js lo sẵn.
>
> Điểm quan trọng là mỗi trang được chọn một cách render riêng. Demo của nhóm em dùng Next.js 16 với App Router.

# Phần 2. Render

## Slide 6. 2.1 Câu hỏi cốt lõi: HTML được tạo khi nào?

_Phút 4 đến 5_

Câu hỏi quan trọng nhất của bài: HTML được tạo khi nào.

SSG tạo một lần lúc build, tức lúc đóng gói dự án. SSR tạo lại mỗi khi có người mở trang. ISR tạo sẵn rồi thỉnh thoảng tạo lại. CSR để trình duyệt tự vẽ. Streaming gửi trang thành nhiều đợt.

Không chế độ nào tốt nhất, em sẽ đi qua từng cái.

**Bản ngắn:**

> Câu hỏi quan trọng nhất là HTML được tạo khi nào.
>
> SSG tạo một lần lúc build. SSR tạo mỗi lần có người mở trang. ISR tạo sẵn rồi thỉnh thoảng tạo lại. CSR để trình duyệt tự vẽ. Streaming gửi trang thành nhiều phần.
>
> Mỗi cách có ưu và nhược điểm riêng, em sẽ đi qua từng cách.

## Slide 7. 2.2 SSG: tạo một lần lúc build

_Phút 5 đến 6_

SSG là Static Site Generation. Lúc build, Next.js tạo sẵn file HTML, có người truy cập thì chỉ việc gửi file đó đi nên rất nhanh.

Trong code không cần cấu hình gì, đây là chế độ mặc định khi trang không dùng dữ liệu theo từng người.

Đổi lại, muốn đổi nội dung thì phải build lại. Ví dụ sửa chính sách đổi trả từ 7 ngày thành 15 ngày thì phải build lại khách mới thấy.

**Bản ngắn:**

> SSG, viết tắt của Static Site Generation, là tạo HTML một lần lúc build, sau đó gửi cùng file đó cho mọi người truy cập. Vì không phải tạo lại nên rất nhanh.
>
> Trong Next.js, đây là chế độ mặc định, không cần cấu hình gì.
>
> Nhược điểm là muốn đổi nội dung thì phải build lại. Phù hợp với trang giới thiệu, blog, tài liệu.

## Slide 8. 2.3 SSR: tạo lại ở mỗi request

_Phút 6 đến 7_

SSR là Server-Side Rendering: server tạo HTML mới cho từng lượt mở trang.

Trong code chỉ thêm dòng force-dynamic. Trang đọc cookie hoặc header thì cũng tự chuyển sang kiểu này.

Ưu điểm là dữ liệu luôn mới và riêng theo từng người, ví dụ trang đơn hàng. Cái giá là server phải làm việc ở mọi lượt, backend chậm thì người dùng chờ theo.

**Bản ngắn:**

> SSR, viết tắt của Server-Side Rendering, là server tạo HTML mới mỗi lần có người mở trang. Ta chỉ cần thêm dòng force-dynamic, hoặc đọc cookie trong trang.
>
> Ưu điểm là dữ liệu luôn mới và riêng theo từng người, ví dụ trang đơn hàng.
>
> Nhược điểm là server phải làm việc ở mọi lượt, backend chậm thì người dùng chờ theo.

## Slide 9. 2.4 ISR: tĩnh nhưng tự làm mới

_Phút 7 đến 8_

ISR là Incremental Static Regeneration: trang tĩnh được tạo lại sau một khoảng thời gian, không cần build lại cả web. Ta khai báo revalidate bằng 10, tức 10 giây.

Chỗ hay bị hiểu nhầm: hết 10 giây trang chưa đổi ngay. Lượt đầu tiên sau mốc đó vẫn nhận bản cũ, server tạo bản mới ở phía sau, lượt sau mới thấy bản mới.

Ví dụ shop đổi giá, người vào đầu tiên còn thấy giá cũ, người vào sau thấy giá mới.

**Bản ngắn:**

> ISR, viết tắt của Incremental Static Regeneration, là trang tĩnh được tạo lại sau một khoảng thời gian, không cần build lại cả web. Ta khai báo bằng revalidate, ví dụ 10 giây.
>
> Lưu ý: hết 10 giây trang chưa đổi ngay. Người vào đầu tiên vẫn thấy bản cũ, server tạo bản mới ở phía sau, người vào sau mới thấy bản mới.

## Slide 10. 2.5 CSR: vẽ trong trình duyệt

_Phút 8 đến 9_

CSR vẫn dùng được trong Next.js: ghi "use client" ở đầu file, rồi lấy dữ liệu trong useEffect. Dòng đó báo rằng code này phải được gửi xuống trình duyệt.

Server vẫn tạo sẵn HTML ở trạng thái Loading, giờ thật chỉ hiện sau khi JavaScript chạy. Demo cố tình chờ 1,5 giây để kịp thấy.

Cách này hợp với trang phải đăng nhập, tương tác nhiều và không cần SEO, ví dụ trang quản trị.

**Bản ngắn:**

> CSR vẫn dùng được trong Next.js. Ta ghi "use client" ở đầu file để code được gửi xuống trình duyệt, rồi lấy dữ liệu trong useEffect.
>
> Server chỉ gửi trạng thái Loading, dữ liệu do trình duyệt điền vào sau.
>
> Cách này hợp với trang phải đăng nhập, tương tác nhiều và không cần SEO, ví dụ dashboard.

## Slide 11. 2.6 Streaming: gửi từng phần

_Phút 9 đến 10_

Bình thường server phải lấy xong toàn bộ dữ liệu mới trả HTML, nên một phần chậm kéo cả trang chậm theo.

Với streaming, ta bọc phần chậm trong Suspense và cho nó nội dung chờ gọi là fallback. Server gửi phần xong trước, phần chậm xong thì gửi tiếp và thay vào đúng chỗ. File loading.tsx là cách làm việc này cho cả trang.

Ví dụ giá sản phẩm hiện ngay, phần đánh giá hiện sau.

**Bản ngắn:**

> Bình thường server phải lấy xong hết dữ liệu mới trả trang, nên một phần chậm làm cả trang chậm.
>
> Streaming giải quyết bằng cách bọc phần chậm trong Suspense. Server gửi phần đã xong trước cùng một nội dung chờ, khi phần chậm xong thì gửi tiếp.
>
> Nếu muốn áp dụng cho cả trang thì dùng file loading.tsx.

# Phần 3. App Router

## Slide 12. 3.1 App Router: thư mục là đường dẫn

_Phút 10 đến 11_

App Router tạo đường dẫn theo thư mục trong app, không cần react-router.

Tên thư mục là một đoạn trên địa chỉ. Thư mục có page.tsx thì ra giao diện, có route.ts thì là API.

Ngoặc vuông là phần thay đổi được, ví dụ san-pham/[id] phục vụ mọi sản phẩm. Ngoặc tròn chỉ để gom file, không hiện trên địa chỉ.

**Bản ngắn:**

> App Router tạo đường dẫn theo thư mục, không cần react-router.
>
> Tên thư mục là một đoạn trên địa chỉ. Thư mục có page.tsx thì ra giao diện, có route.ts thì là API.
>
> Thư mục ngoặc vuông là phần thay đổi được, ví dụ id của sản phẩm. Thư mục ngoặc tròn chỉ để gom file, không hiện trên địa chỉ.

## Slide 13. 3.2 Các file đặc biệt trong một route

_Phút 11 đến 12_

Trong mỗi thư mục, tên file quyết định vai trò. page là nội dung trang, layout là khung dùng chung, loading hiện khi đang tải, error hiện khi có lỗi, not-found là trang 404.

Lưu ý error.tsx phải có "use client" vì có nút thử lại.

Ta chỉ cần đặt đúng tên, Next.js tự gọi đúng lúc.

**Bản ngắn:**

> Trong mỗi thư mục, tên file quyết định vai trò của nó.
>
> page là nội dung trang, layout là khung dùng chung, loading hiện khi đang tải, error hiện khi có lỗi, not-found hiện khi không tìm thấy.
>
> Ta chỉ cần đặt đúng tên, Next.js tự gọi đúng lúc, không phải viết if trong trang.

## Slide 14. 3.3 Layout lồng nhau

_Phút 12 đến 13_

Layout là khung bao quanh trang, thường chứa menu, đặt ở thư mục nào thì bao các trang trong thư mục đó.

Layout lồng được vào nhau: khung ngoài trong app chứa html, body và thanh điều hướng, khung trong thư mục demo giới hạn bề ngang.

Chuyển trang thì chỉ nội dung thay đổi, khung giữ nguyên. Ví dụ chữ đang gõ ở ô tìm kiếm trên menu vẫn còn.

**Bản ngắn:**

> Layout là khung bao quanh trang, thường chứa menu. Đặt ở thư mục nào thì bao các trang trong thư mục đó.
>
> Các layout lồng được vào nhau: khung ngoài cùng cho cả web, khung bên trong cho từng khu vực.
>
> Khi chuyển trang, chỉ nội dung thay đổi, khung giữ nguyên nên không mất những gì đang có trên đó.

# Phần 4. Component và dữ liệu

## Slide 15. 4.1 Server Component và Client Component

_Phút 13 đến 14_

Đây là khái niệm dễ nhầm nhất. Next.js chia component thành hai loại theo nơi chạy.

Server Component là mặc định, chạy trên server, không gửi code xuống. Nó lấy dữ liệu trực tiếp và giữ được khóa bí mật, nhưng không có state và không bắt được sự kiện.

Client Component có "use client" ở đầu file, dùng được useState, useEffect, onClick. Nó vẫn được server tạo HTML trước, rồi mới chạy ở trình duyệt.

Ví dụ tên và giá sản phẩm là Server Component, nút thêm vào giỏ là Client Component.

**Bản ngắn:**

> Next.js có hai loại component.
>
> Server Component là mặc định, chạy trên server, không gửi code xuống trình duyệt. Nó lấy dữ liệu trực tiếp và giữ được khóa bí mật, nhưng không bắt được sự kiện.
>
> Client Component có dòng "use client", dùng được state và onClick.
>
> Lưu ý Client Component vẫn được server tạo HTML trước, rồi mới chạy ở trình duyệt.

## Slide 16. 4.2 Ghép hai loại: đặt "use client" ở lá

_Phút 14 đến 15_

Một trang thường dùng cả hai. "Đặt use client ở lá" nghĩa là chỉ ghi ở thành phần nhỏ cần tương tác, không ghi ở đầu cả trang.

Ở code bên phải, trang vẫn là Server Component, chỉ LikeButton là Client Component. Dữ liệu truyền xuống phải gửi qua mạng được, như số hay chữ, không phải hàm thường.

Làm vậy trình duyệt chỉ tải code của nút bấm.

**Bản ngắn:**

> Một trang thường dùng cả hai loại. Nguyên tắc là chỉ ghi "use client" ở thành phần nhỏ cần tương tác, ví dụ nút thích, còn cả trang vẫn là Server Component.
>
> Dữ liệu truyền từ server xuống client phải là dạng gửi được, như số hay chữ, không phải hàm.
>
> Làm vậy thì trình duyệt tải ít JavaScript hơn.

## Slide 17. 4.3 Lấy dữ liệu trong Server Component

_Phút 15 đến 16_

Trong React thuần, hiện một danh sách phải tạo state, viết useEffect, gọi fetch và viết thêm API ở backend.

Với Server Component, ta khai báo component là async rồi await dữ liệu ngay trong đó, đọc thẳng database được. Đang tải đã có loading.tsx, lỗi đã có error.tsx.

Demo dùng dữ liệu giả, trễ 1 giây để thấy màn hình chờ.

**Bản ngắn:**

> Trong React thuần, lấy dữ liệu phải dùng useState, useEffect, fetch và thường viết thêm API.
>
> Với Server Component, ta khai báo component là async rồi await dữ liệu ngay trong đó, có thể đọc thẳng database.
>
> Màn hình chờ đã có loading.tsx, lỗi đã có error.tsx.

## Slide 18. 4.4 Cache và làm mới dữ liệu

_Phút 16 đến 17_

Cache là lưu kết quả lại để lần sau dùng luôn: nhanh hơn nhưng dữ liệu có thể cũ.

Từ Next.js 15, fetch mặc định không lưu. force-cache là lưu lại, revalidate 60 là sau 60 giây thì lấy lại.

Muốn làm mới ngay khi dữ liệu thay đổi thì dùng revalidatePath, revalidateTag hoặc updateTag, ví dụ admin sửa giá và khách thấy ngay.

Hành vi cache đã đổi giữa các phiên bản, nên đọc đúng tài liệu bản đang dùng.

**Bản ngắn:**

> Cache là lưu kết quả lại để lần sau dùng luôn. Nhanh hơn nhưng dữ liệu có thể cũ.
>
> Từ Next.js 15, fetch mặc định không cache, muốn lưu phải ghi rõ.
>
> Có hai cách làm mới: theo thời gian bằng revalidate, hoặc làm mới ngay sau khi sửa dữ liệu bằng revalidatePath, revalidateTag hay updateTag.

## Slide 19. 4.5 Server Actions: ghi dữ liệu

_Phút 17 đến 18_

Để ghi dữ liệu, Next.js có Server Actions. Hàm có "use server" chạy trên server, form gắn thẳng hàm đó vào action. Không cần viết API hay fetch, ghi xong gọi revalidatePath để danh sách cập nhật.

Phía sau vẫn là request POST ai cũng gửi được, nên trong hàm phải kiểm tra đăng nhập, quyền và dữ liệu.

Demo lưu ghi chú trong bộ nhớ, khởi động lại server là mất.

**Bản ngắn:**

> Để ghi dữ liệu, Next.js có Server Actions. Ta viết một hàm có "use server" rồi gắn thẳng vào form, không cần tự viết API hay fetch.
>
> Ghi xong thì gọi revalidatePath để trang cập nhật.
>
> Cần nhớ ai cũng có thể gửi request đó, nên trong hàm phải kiểm tra đăng nhập, quyền và dữ liệu.

# Phần 5. Công cụ có sẵn

## Slide 20. 5.1 next/image và next/font

_Phút 18 đến 19_

next/image đổi kích thước ảnh theo màn hình, xuất WebP, chỉ tải khi sắp nhìn thấy và giữ chỗ để trang không giật.

next/font tải font lúc build rồi tự phục vụ, không gọi sang Google khi chạy.

Ví dụ điện thoại màn hình nhỏ thì chỉ tải ảnh nhỏ, không tải ảnh gốc.

**Bản ngắn:**

> Next.js tối ưu sẵn ảnh và font.
>
> next/image tự đổi kích thước ảnh theo màn hình, chỉ tải ảnh khi sắp nhìn thấy và giữ chỗ để trang không giật.
>
> next/font tải font lúc build rồi tự phục vụ, không gọi sang Google khi chạy.

## Slide 21. 5.2 next/link, Metadata và Turbopack

_Phút 19 đến 20_

Ba công cụ nữa. next/link chuyển trang không tải lại toàn bộ và tải trước trang đích. Metadata API đặt tiêu đề, mô tả cho từng trang. Turbopack là công cụ đóng gói code mặc định của Next.js 16.

**Bản ngắn:**

> Còn ba công cụ nữa.
>
> next/link chuyển trang mà không tải lại toàn bộ, lại còn tải trước trang đích nên bấm vào là hiện nhanh.
>
> Metadata đặt tiêu đề và mô tả riêng cho từng trang, giúp SEO.
>
> Turbopack là công cụ đóng gói code mặc định của Next.js 16.

# Phần 6. Demo và kết luận

## Slide 22. 6.1 Demo trực tiếp: render

_Phút 20 đến 24_

CHUẨN BỊ TRƯỚC BUỔI: mở sẵn https://seminar-nextjs-xi.vercel.app/demos, mở lướt các trang demo vài phút trước khi lên, mở DevTools một lần và chọn Disable cache ở tab Network. Dự phòng khi mất mạng: trong thư mục dự án chạy npm run build rồi npm start, dùng http://localhost:3000/demos.

Bước 1, ISR (30 giây). Làm: mở /rendering/isr, đọc to giờ. F5 một lần. Nói: "Giờ đứng yên vì đây là file tĩnh. Em để đó 10 giây và xem trang khác trước."

Bước 2, SSG (30 giây). Làm: mở /rendering/ssg, F5 ba lần. Nói: "Đây là giờ lúc build, F5 bao nhiêu lần cũng vậy."

Bước 3, SSR (30 giây). Làm: mở /rendering/ssr, F5 ba lần. Nói: "Cùng đoạn code hiện giờ, thêm force-dynamic thì giờ đổi mỗi lần vì server tạo lại trang."

Bước 4, CSR (1 phút). Làm: mở /rendering/csr, F5, chỉ vào chữ Loading. Bấm Ctrl+U và tìm chữ Loading. Nói: "HTML server gửi về chỉ có Loading, không có giờ. Giờ do JavaScript điền vào sau."

Bước 5, Streaming (45 giây). Làm: mở /streaming, F5. Nói: "Tiêu đề và khối xanh dương hiện ngay. Ba giây sau khối xanh lá mới tới, trong cùng lượt tải."

Bước 6, quay lại ISR (45 giây). Làm: mở /rendering/isr, F5 hai lần. Nói: "Lần đầu có thể vẫn là giờ cũ, lúc này server tạo bản mới ở phía sau. Lần thứ hai thì thấy giờ mới."

Nếu ISR đã hiện giờ mới ngay từ đầu thì server đã tạo lại trước đó, chỉ cần nói giờ đã đổi so với lúc nãy.

**Bản ngắn:**

> Em xin demo phần render, theo thứ tự sau.
>
> ISR: ghi lại giờ, lát nữa quay lại.
>
> SSG: F5 nhiều lần, giờ đứng yên vì là giờ lúc build.
>
> SSR: F5 thì giờ đổi mỗi lần.
>
> CSR: hiện Loading trước, rồi trình duyệt mới điền giờ.
>
> Streaming: khối nhanh hiện ngay, khối chậm hiện sau 3 giây.
>
> Quay lại ISR: F5 hai lần thì thấy giờ mới.

## Slide 23. 6.2 Demo trực tiếp: component và dữ liệu

_Phút 24 đến 27_

Chỉ cần bấm trên trang, không mở DevTools.

Bước 1, Server và Client. Làm: mở /components, bấm nút đếm vài lần, rồi chỉ vào dòng Node và hệ điều hành. Nói: "Nút này chạy ở trình duyệt. Còn dòng này được tính trên server, máy em chỉ nhận kết quả."

Bước 2, Posts. Làm: mở /posts, chỉ vào khung chờ, bấm "Bài viết số 3". Nói: "Địa chỉ là /posts/3, một file [id] phục vụ mọi bài viết."

Bước 3, Server Actions. Làm: mở /actions, nhập "Xin chào seminar", bấm Thêm. Nói: "Ghi chú được gửi lên server và danh sách cập nhật, em không phải viết API."

Bước 4, Lỗi. Làm: mở /error-demo, bấm Gây lỗi, chỉ vào menu, bấm Thử lại. Nói: "Chỉ phần bị lỗi được thay, menu vẫn dùng được."

Nếu ghi chú không hiện hoặc biến mất, nói: "Demo chỉ lưu trong bộ nhớ server nên dữ liệu không được giữ lâu." rồi đi tiếp.

**Bản ngắn:**

> Tiếp theo là demo component và dữ liệu.
>
> Components: nút đếm chạy ở trình duyệt, dòng Node đến từ server.
>
> Posts: hiện khung chờ, bấm vào một bài thì đường dẫn đổi theo id.
>
> Actions: thêm ghi chú mà không cần viết API.
>
> Error demo: lỗi chỉ ảnh hưởng phần nội dung, menu vẫn dùng được.

## Slide 24. 6.3 Khi nào dùng cái nào?

_Phút 27 đến 28_

Tóm lại nên chọn gì. Nội dung ít đổi thì HTML tĩnh là đủ. Công cụ nội bộ không cần SEO thì React với Vite đơn giản hơn. Web công khai cần SEO và tương tác thì dùng Next.js với SSG hoặc ISR. Dữ liệu riêng theo người dùng mà cần SEO thì dùng SSR.

Nên cân nhắc khi backend xử lý nặng hoặc nhóm chưa quen cách cache.

**Bản ngắn:**

> Tóm lại, nên chọn theo nhu cầu.
>
> Nội dung ít đổi thì HTML tĩnh là đủ. Công cụ nội bộ không cần SEO thì dùng React với Vite. Web công khai cần SEO và tương tác thì dùng Next.js với SSG hoặc ISR. Cần dữ liệu riêng theo người dùng thì dùng SSR.
>
> Nên cân nhắc khi backend nặng hoặc nhóm chưa quen cách cache.

## Slide 25. Hỏi đáp

_Phút 28 đến 33_

Phần trình bày của nhóm em đến đây là hết, em cảm ơn thầy và các bạn đã lắng nghe. Em xin mời thầy và các bạn đặt câu hỏi.

Nếu chưa ai hỏi, có thể tự mở đầu bằng một trong các câu sau.

SSR có nhanh hơn CSR không? Không chắc. SSR trả về HTML đã có nội dung, nhưng nếu backend chậm thì người dùng nhìn màn hình trắng lâu hơn. Có thể dùng streaming để cải thiện.

Có bắt buộc dùng Vercel không? Không. Chạy được bằng npm start trên server Node hoặc đóng gói Docker.

Middleware đâu rồi? Từ Next.js 16, file này đổi tên thành proxy.ts, dùng để chuyển hướng hoặc kiểm tra trước khi request vào trang.

Pages Router còn dùng được không? Còn, nhưng dự án mới nên dùng App Router.

Đã có backend riêng thì dùng Next.js được không? Được, Server Component gọi sang như một API bình thường.

Câu nào chưa chắc thì nói sẽ kiểm tra lại, đừng đoán.

**Bản ngắn:**

> Phần trình bày của nhóm em đến đây là hết. Em cảm ơn thầy và các bạn đã lắng nghe, và em xin mời thầy cùng các bạn đặt câu hỏi.
