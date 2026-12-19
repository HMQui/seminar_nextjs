// Single source of slide content for the HTML, PPTX and script builds. `notes` is the talk, `min` its minutes.
const card = (h, t) => ({ h, t });

const raw = [
  { type: "title", min: 0.5, title: "Next.js", subtitle: "Giới thiệu và demo trực tiếp", tag: "Seminar · React Framework",
    notes: `Chào thầy và các bạn. Hôm nay nhóm em xin trình bày về đề tài Next.js, một framework xây trên React. Cuối bài em sẽ có demo nhỏ cho các nội dung đã trình bày.`,
    short: `Chào thầy và các bạn. Hôm nay nhóm em xin trình bày về đề tài Next.js, một framework được xây trên React. Cuối bài em sẽ demo các nội dung đã trình bày.` },

  { type: "table", min: 0.5, title: "Nội dung buổi hôm nay", head: ["Phần", "Câu hỏi cần trả lời"],
    rows: [
      ["1. Vấn đề", "React thuần thiếu gì?"],
      ["2. Render", "HTML được tạo ở đâu, lúc nào?"],
      ["3. App Router", "Tổ chức trang và layout ra sao?"],
      ["4. Component và dữ liệu", "Code nào chạy ở server, code nào ở trình duyệt?"],
      ["5. Công cụ có sẵn", "Framework làm sẵn những gì?"],
      ["6. Demo và kết luận", "Khi nào nên dùng Next.js?"],
    ],
    notes: `Bài của nhóm em gồm sáu phần, theo đúng thứ tự trên bảng.
Phần 1 là vấn đề: React thuần còn thiếu gì.
Phần 2 là render: trang HTML được tạo ở đâu và lúc nào.
Phần 3 là App Router: cách tổ chức trang và layout.
Phần 4 là component và dữ liệu: code nào chạy ở server, code nào chạy ở trình duyệt.
Phần 5 là các công cụ Next.js làm sẵn.
Phần 6 là demo và kết luận: khi nào nên dùng Next.js.`,
    short: `Bài của nhóm em gồm sáu phần.
Đầu tiên là vấn đề của React thuần. Tiếp theo là các cách render, tức trang được tạo ở đâu và lúc nào. Phần ba là App Router, cách tổ chức trang. Phần bốn là component và dữ liệu. Phần năm là các công cụ có sẵn. Cuối cùng là demo và kết luận.` },

  { type: "cards", min: 1, title: "React thuần: trình duyệt nhận được gì?", cols: 3,
    items: [
      card("1. Nhận HTML rỗng", "Trình duyệt chỉ nhận <div id=\"root\"></div>. Người dùng thấy trang trắng."),
      card("2. Tải và chạy JS", "Phải tải bundle, chạy React rồi mới biết cần vẽ gì."),
      card("3. Gọi API rồi mới vẽ", "Dữ liệu về sau cùng, lúc này người dùng mới thấy nội dung."),
    ], note: "Ba bước nối tiếp nhau, bước sau phải chờ bước trước.",
    notes: `Trước khi nói Next.js làm được gì, em xin nói về vấn đề nó giải quyết. Một ứng dụng React thuần thường render theo kiểu CSR, viết tắt của Client-Side Rendering, nghĩa là giao diện được vẽ ở phía trình duyệt. Máy chủ chỉ gửi một file HTML gần như rỗng, trong đó có một thẻ div với id là root.
Sau khi nhận file đó, trình duyệt làm lần lượt ba bước.
Bước một, tải file JavaScript chứa toàn bộ ứng dụng. Lúc này màn hình vẫn trắng.
Bước hai, chạy React. React tạo ra khung giao diện và gắn vào thẻ div root. Lúc này đã thấy khung trang nhưng chưa có dữ liệu.
Bước ba, khung đã hiện xong thì useEffect mới chạy. useEffect là nơi React cho ta chạy code sau khi vẽ, và ở đó ta gọi API lấy dữ liệu. Có dữ liệu rồi React vẽ lại lần nữa, người dùng mới thấy nội dung.
Bước sau phải chờ bước trước, nên mạng càng chậm, máy càng yếu thì người dùng chờ càng lâu.
Ví dụ: mở trang sản phẩm bằng mạng yếu, ta thấy trắng màn hình, rồi vòng xoay, rồi mới thấy giá.`,
    short: `Trước hết là vấn đề Next.js giải quyết. React thuần render ở trình duyệt, gọi là CSR, viết tắt của Client-Side Rendering. Server chỉ gửi một file HTML gần như rỗng.
Trình duyệt phải làm ba bước: tải JavaScript, chạy React để vẽ khung, rồi gọi API trong useEffect để lấy dữ liệu.
Ba bước này nối tiếp nhau, nên mạng yếu hay máy yếu thì người dùng phải chờ lâu.` },

  { type: "cards", min: 1, title: "Hệ quả và những việc phải tự làm", cols: 2,
    items: [
      card("Lần mở đầu chậm", "Càng nhiều JS và mạng càng yếu thì trang trắng càng lâu."),
      card("SEO và chia sẻ liên kết", "Trình thu thập đơn giản và bản xem trước liên kết chỉ thấy HTML rỗng."),
      card("Tự ghép công cụ", "Router, bundler, tối ưu ảnh, chia nhỏ code: mỗi dự án chọn một kiểu."),
      card("Tách backend", "Muốn giấu khóa API hay truy cập database thì phải dựng thêm server."),
    ],
    notes: `Cách làm trên kéo theo bốn hệ quả.
Một là lần mở đầu tiên chậm, vì phải đi qua đủ ba bước vừa nói.
Hai là khó được tìm thấy trên Google, gọi là SEO, và xem trước liên kết bị trống. Vì HTML ban đầu chưa có nội dung, mà nhiều công cụ chỉ đọc HTML. Ví dụ gửi link đôi giày vào nhóm chat thì không hiện ảnh giày.
Ba là phải tự ghép công cụ. React chỉ lo phần giao diện. Muốn chia trang thì phải cài thêm thư viện router, muốn đóng gói code thì chọn thêm bundler, muốn ảnh nhẹ thì tự xử lý. Mỗi dự án chọn một kiểu.
Bốn là phải dựng backend riêng khi có việc cần giữ bí mật. Code React chạy trên máy người dùng, nên khóa API thanh toán hay mật khẩu database đặt trong đó thì ai cũng xem được. Vì vậy phải viết thêm một server, ví dụ bằng Express.
Next.js giải quyết được vì nó có sẵn phần chạy trên server. HTML được tạo sẵn nên trang hiện nhanh và có nội dung cho công cụ tìm kiếm. Router, đóng gói code và tối ưu ảnh đã có sẵn. Code chạy trên server không bị gửi xuống trình duyệt, nên giữ được khóa bí mật mà không cần dựng server riêng.`,
    short: `Cách đó dẫn đến bốn hạn chế.
Một là lần mở đầu tiên chậm.
Hai là bất lợi cho SEO và xem trước liên kết, vì HTML ban đầu chưa có nội dung.
Ba là React chỉ lo giao diện, router hay tối ưu ảnh phải tự ghép.
Bốn là muốn giữ khóa bí mật thì phải dựng thêm backend.
Next.js giải quyết được vì nó có sẵn phần chạy trên server và các công cụ cần thiết.` },

  { type: "cards", min: 1, title: "Next.js là gì?", cols: 2,
    items: [
      card("React framework", "Bạn vẫn viết component, hook, JSX như cũ. Next.js lo phần xung quanh."),
      card("Render linh hoạt", "Chọn SSG, SSR, ISR hay CSR cho từng trang, không phải cả dự án."),
      card("Có sẵn công cụ", "Routing theo thư mục, tối ưu ảnh và font, metadata cho SEO, API route."),
      card("Full-stack một dự án", "Code chạy trên server và trình duyệt nằm chung một codebase."),
    ],
    notes: `React là thư viện dựng giao diện. Next.js là framework dùng React: ta vẫn viết component và hook như cũ, còn Next.js lo phần xung quanh.
Nó trả lời sẵn các câu hỏi: đường dẫn khai báo thế nào, HTML tạo ở đâu, dữ liệu lấy ra sao, ảnh và font tối ưu thế nào.
Điểm quan trọng là cách render được chọn cho từng trang, không phải cho cả dự án. Code chạy trên server và code chạy ở trình duyệt nằm chung trong một dự án. Phần demo của nhóm em dùng Next.js 16 với App Router.
Ví dụ web bán hàng: trang giới thiệu dùng SSG, còn trang đơn hàng dùng SSR.`,
    short: `React là thư viện dựng giao diện, còn Next.js là framework dùng React. Ta vẫn viết component và hook như cũ, còn đường dẫn, cách render, lấy dữ liệu và tối ưu thì Next.js lo sẵn.
Điểm quan trọng là mỗi trang được chọn một cách render riêng. Demo của nhóm em dùng Next.js 16 với App Router.` },

  { type: "table", min: 1, title: "Câu hỏi cốt lõi: HTML được tạo khi nào?", head: ["Chế độ", "HTML tạo khi", "Dùng cho"],
    rows: [
      ["SSG", "Lúc build", "Blog, trang giới thiệu, tài liệu"],
      ["SSR", "Mỗi request", "Dữ liệu theo người dùng, luôn mới"],
      ["ISR", "Build + làm mới định kỳ", "Tin tức, danh sách sản phẩm"],
      ["CSR", "Trong trình duyệt", "Dashboard sau đăng nhập"],
      ["Streaming", "Gửi từng phần", "Trang có phần dữ liệu chậm"],
    ], note: "Chọn riêng cho từng trang. Năm chế độ này đi lần lượt ở các slide sau.",
    notes: `Đây là câu hỏi quan trọng nhất của bài: HTML được tạo ở đâu và vào lúc nào. Trả lời được câu này là hiểu được các chế độ render.
SSG, Static Site Generation, tạo HTML một lần lúc build, tức lúc đóng gói dự án trước khi đưa lên server.
SSR, Server-Side Rendering, tạo lại HTML mỗi khi có người mở trang.
ISR, Incremental Static Regeneration, tạo sẵn rồi sau một khoảng thời gian thì tạo lại.
CSR, Client-Side Rendering, để trình duyệt tự vẽ.
Còn Streaming là gửi trang thành nhiều đợt.
Không có chế độ nào tốt nhất, mỗi cái được cái này thì mất cái kia. Sau đây em đi vào từng chế độ, kèm code và trang demo.`,
    short: `Câu hỏi quan trọng nhất là HTML được tạo khi nào.
SSG tạo một lần lúc build. SSR tạo mỗi lần có người mở trang. ISR tạo sẵn rồi thỉnh thoảng tạo lại. CSR để trình duyệt tự vẽ. Streaming gửi trang thành nhiều phần.
Mỗi cách có ưu và nhược điểm riêng, em sẽ đi qua từng cách.` },

  { type: "code", min: 1, title: "SSG: tạo một lần lúc build",
    bullets: ["HTML có sẵn trước khi người dùng truy cập", "Phát như file tĩnh, đặt được trên CDN", "Đổi nội dung thì phải build lại", "Demo /rendering/ssg: F5, giờ không đổi"],
    code: "// app/rendering/ssg/page.tsx\n// Không cần cấu hình gì: trang không dùng\n// dữ liệu theo request sẽ là trang tĩnh\nexport default function Page() {\n  return <p>{new Date().toString()}</p>;\n}",
    notes: `SSG là Static Site Generation. Lúc chạy lệnh build, Next.js render trang ra file HTML và lưu lại. Khi có người truy cập, server chỉ việc gửi file đó đi, nên rất nhanh. File này cũng có thể đặt trên CDN, là mạng các máy chủ ở nhiều nơi, người dùng tải từ máy gần mình nhất.
Nhìn code bên phải: không có cấu hình nào cả. Trang không dùng dữ liệu theo từng người truy cập thì mặc định là trang tĩnh.
Đổi lại, muốn đổi nội dung thì phải build lại. Trên demo, giờ hiển thị là giờ lúc build. Lưu ý điều này chỉ đúng với bản build, còn chạy npm run dev thì trang được render lại mỗi lần.
Ví dụ trang đổi trả: sửa 7 ngày thành 15 ngày thì phải build lại, khách mới thấy.`,
    short: `SSG, viết tắt của Static Site Generation, là tạo HTML một lần lúc build, sau đó gửi cùng file đó cho mọi người truy cập. Vì không phải tạo lại nên rất nhanh.
Trong Next.js, đây là chế độ mặc định, không cần cấu hình gì.
Nhược điểm là muốn đổi nội dung thì phải build lại. Phù hợp với trang giới thiệu, blog, tài liệu.` },

  { type: "code", min: 1, title: "SSR: tạo lại ở mỗi request",
    bullets: ["Dữ liệu luôn mới", "Đọc được cookie, header của người dùng", "Server phải làm việc ở mọi lượt truy cập", "Backend chậm thì người dùng chờ theo"],
    code: "// app/rendering/ssr/page.tsx\nexport const dynamic = \"force-dynamic\";\n\nexport default function Page() {\n  return <p>{new Date().toString()}</p>;\n}",
    notes: `SSR là Server-Side Rendering: server tạo HTML mới cho từng request, tức từng lượt mở trang.
Trong code chỉ thêm một dòng, export const dynamic bằng force-dynamic. Ngoài ra, trang đọc cookie hoặc header của người dùng thì cũng tự chuyển sang kiểu này.
Ưu điểm là dữ liệu luôn mới và có thể khác nhau theo từng người, mà HTML vẫn có đầy đủ nội dung. Cái giá là server phải làm việc ở mọi lượt truy cập, và nếu backend chậm thì người dùng phải chờ theo.
Ví dụ: An và Bình cùng mở trang đơn hàng, mỗi người thấy đơn của riêng mình.`,
    short: `SSR, viết tắt của Server-Side Rendering, là server tạo HTML mới mỗi lần có người mở trang. Ta chỉ cần thêm dòng force-dynamic, hoặc đọc cookie trong trang.
Ưu điểm là dữ liệu luôn mới và riêng theo từng người, ví dụ trang đơn hàng.
Nhược điểm là server phải làm việc ở mọi lượt, backend chậm thì người dùng chờ theo.` },

  { type: "code", min: 1.5, title: "ISR: tĩnh nhưng tự làm mới",
    bullets: ["ISR = Incremental Static Regeneration: tạo lại trang tĩnh sau mỗi khoảng thời gian, không cần build lại", "Người dùng nhận bản tĩnh đã có sẵn", "Quá 10 giây, lượt truy cập kế tiếp vẫn nhận bản cũ", "Server tạo bản mới ở nền", "Lượt sau đó mới thấy bản mới"],
    code: "// app/rendering/isr/page.tsx\nexport const revalidate = 10; // giây\n\nexport default function Page() {\n  return <p>{new Date().toString()}</p>;\n}",
    notes: `ISR là viết tắt của Incremental Static Regeneration, hiểu là tạo lại dần các trang tĩnh. Trang được tạo sẵn như SSG, nhưng sau một khoảng thời gian thì server tự tạo lại, không cần build lại cả web. Trong code chỉ cần export const revalidate bằng 10, tức 10 giây.
Chỗ hay bị hiểu nhầm: sau 10 giây trang không tự đổi. Lượt truy cập đầu tiên sau mốc đó vẫn nhận bản cũ, đồng thời báo cho server tạo bản mới ở phía sau. Lượt sau nữa mới thấy bản mới. Nhờ vậy không ai phải ngồi chờ.
Ví dụ đặt 60 giây: shop đổi giá từ 100 nghìn xuống 90 nghìn. Hết 60 giây, người vào đầu tiên vẫn thấy 100 nghìn, người vào sau thấy 90 nghìn.
Dữ liệu không được phép cũ, như số dư ngân hàng, thì dùng SSR.`,
    short: `ISR, viết tắt của Incremental Static Regeneration, là trang tĩnh được tạo lại sau một khoảng thời gian, không cần build lại cả web. Ta khai báo bằng revalidate, ví dụ 10 giây.
Lưu ý: hết 10 giây trang chưa đổi ngay. Người vào đầu tiên vẫn thấy bản cũ, server tạo bản mới ở phía sau, người vào sau mới thấy bản mới.` },

  { type: "code", min: 1, title: "CSR: vẽ trong trình duyệt",
    bullets: ["Vẫn dùng được trong Next.js khi cần", "Hợp với dữ liệu riêng tư, tương tác nhiều", "Phải tự xử lý trạng thái đang tải", "Demo: thấy Loading… rồi mới có giờ"],
    code: "\"use client\";\n\nexport default function Page() {\n  const [time, setTime] = useState(null);\n  useEffect(() => {\n    setTimeout(() => setTime(Date.now()), 1500);\n  }, []);\n  return <p>{time ?? \"Loading…\"}</p>;\n}",
    notes: `CSR không biến mất khi dùng Next.js. Muốn dùng, ta ghi dòng "use client" ở đầu file rồi lấy dữ liệu trong useEffect như React quen thuộc.
Dòng "use client" báo cho Next.js rằng code trong file này phải được gửi xuống trình duyệt. Có nó thì mới dùng được useState, useEffect và sự kiện bấm nút. Không có nó thì component chỉ chạy trên server.
Một điểm cần nói rõ: trang này vẫn được server tạo sẵn HTML ở trạng thái ban đầu, tức là chữ Loading. Giờ thật chỉ xuất hiện sau khi JavaScript chạy ở trình duyệt. Demo cố tình chờ 1,5 giây để thầy và các bạn kịp thấy.
Cách này hợp với trang phải đăng nhập, bấm qua lại nhiều và không cần SEO, ví dụ trang quản trị của chủ shop.`,
    short: `CSR vẫn dùng được trong Next.js. Ta ghi "use client" ở đầu file để code được gửi xuống trình duyệt, rồi lấy dữ liệu trong useEffect.
Server chỉ gửi trạng thái Loading, dữ liệu do trình duyệt điền vào sau.
Cách này hợp với trang phải đăng nhập, tương tác nhiều và không cần SEO, ví dụ dashboard.` },

  { type: "code", min: 1.5, title: "Streaming: gửi từng phần",
    bullets: ["Phần sẵn sàng được gửi trước", "Suspense chỉ ra phần nào được phép chờ", "fallback hiện trong lúc chờ", "Một truy vấn chậm không chặn cả trang"],
    code: "<h1>Tiêu đề hiện ngay</h1>\n\n<Suspense fallback={<p>Đang tải…</p>}>\n  <Slow />\n</Suspense>\n\nasync function Slow() {\n  await new Promise(r => setTimeout(r, 3000));\n  return <p>Xong sau 3 giây</p>;\n}",
    notes: `Bình thường server phải lấy xong toàn bộ dữ liệu rồi mới trả HTML, nên một truy vấn chậm kéo cả trang chậm theo.
Với streaming, ta bọc phần chậm trong Suspense và cho nó một fallback, tức nội dung tạm hiện trong lúc chờ. Server gửi ngay khung trang cùng nội dung tạm, khi phần chậm xong thì gửi tiếp trong cùng lượt tải đó và thay vào đúng chỗ.
File loading.tsx chính là một Suspense được tạo sẵn cho cả trang.
Ví dụ: giá sản phẩm hiện ngay, còn phần đánh giá tải chậm thì hiện sau.`,
    short: `Bình thường server phải lấy xong hết dữ liệu mới trả trang, nên một phần chậm làm cả trang chậm.
Streaming giải quyết bằng cách bọc phần chậm trong Suspense. Server gửi phần đã xong trước cùng một nội dung chờ, khi phần chậm xong thì gửi tiếp.
Nếu muốn áp dụng cho cả trang thì dùng file loading.tsx.` },

  { type: "table", min: 1, title: "App Router: thư mục là đường dẫn", head: ["File", "URL"],
    rows: [
      ["app/page.tsx", "/ (trang chủ)"],
      ["app/about/page.tsx", "/about"],
      ["app/blog/[slug]/page.tsx", "/blog/hello (tham số động)"],
      ["app/(demo)/actions/page.tsx", "/actions (nhóm không vào URL)"],
      ["app/api/hello/route.ts", "/api/hello (API trả JSON)"],
    ], note: "Không cần react-router: đặt file đúng chỗ là có URL.",
    notes: `App Router là cách Next.js tạo đường dẫn dựa trên thư mục. Ta không phải khai báo danh sách route như khi dùng react-router, chỉ cần tạo thư mục và file trong thư mục app.
Quy tắc thứ nhất: tên thư mục là một đoạn trên địa chỉ. Thư mục app/lien-he ứng với địa chỉ /lien-he.
Quy tắc thứ hai: thư mục chỉ mở được trên trình duyệt khi bên trong có file page.tsx hoặc route.ts. page.tsx trả về giao diện, route.ts trả về dữ liệu để làm API.
Quy tắc thứ ba: thư mục có ngoặc vuông là phần thay đổi được. Một file app/san-pham/[id]/page.tsx phục vụ cả /san-pham/1, /san-pham/2, /san-pham/3. Khi mở /san-pham/2 thì biến id có giá trị là 2.
Quy tắc thứ tư: thư mục có ngoặc tròn chỉ để gom file, không xuất hiện trên địa chỉ. Ví dụ app/(demo)/actions ứng với /actions.`,
    short: `App Router tạo đường dẫn theo thư mục, không cần react-router.
Tên thư mục là một đoạn trên địa chỉ. Thư mục có page.tsx thì ra giao diện, có route.ts thì là API.
Thư mục ngoặc vuông là phần thay đổi được, ví dụ id của sản phẩm. Thư mục ngoặc tròn chỉ để gom file, không hiện trên địa chỉ.` },

  { type: "table", min: 1, title: "Các file đặc biệt trong một route", head: ["File", "Vai trò"],
    rows: [
      ["page.tsx", "Nội dung của trang"],
      ["layout.tsx", "Khung dùng chung, giữ nguyên khi chuyển trang"],
      ["loading.tsx", "Giao diện chờ tự động"],
      ["error.tsx", "Bắt lỗi của route, phần ngoài vẫn chạy"],
      ["not-found.tsx", "Giao diện 404"],
    ],
    notes: `Trong mỗi thư mục, tên file quyết định file đó dùng để làm gì. Ta chỉ cần đặt đúng tên, Next.js tự gọi đúng lúc.
page.tsx là nội dung chính của trang.
layout.tsx là khung dùng chung, ví dụ thanh menu, được giữ nguyên khi chuyển trang.
loading.tsx hiện ra trong lúc trang đang chờ dữ liệu.
error.tsx hiện ra khi trang bị lỗi. Chỉ phần nội dung bị thay, thanh menu vẫn bấm được. File này phải có "use client" vì có nút thử lại.
not-found.tsx hiện ra khi không tìm thấy, tức trang 404.
Ví dụ trang đơn hàng: đang tải thì hiện loading, mất database thì hiện error, sai mã đơn thì hiện not-found. Ta không phải tự viết if.`,
    short: `Trong mỗi thư mục, tên file quyết định vai trò của nó.
page là nội dung trang, layout là khung dùng chung, loading hiện khi đang tải, error hiện khi có lỗi, not-found hiện khi không tìm thấy.
Ta chỉ cần đặt đúng tên, Next.js tự gọi đúng lúc, không phải viết if trong trang.` },

  { type: "code", min: 1, title: "Layout lồng nhau",
    bullets: ["layout bọc các trang bên trong thư mục của nó", "Layout con nằm trong layout cha", "Chuyển trang không render lại layout", "Dự án demo: app/(demo)/layout.tsx"],
    code: "// app/layout.tsx: bắt buộc, bọc mọi trang\n<html><body>\n  <Nav />\n  {children}\n</body></html>\n\n// app/(demo)/layout.tsx: chỉ bọc các demo\n<main className=\"max-w-4xl\">\n  {children}\n</main>",
    notes: `Layout là phần khung bao quanh nội dung, thường là thanh menu, thanh bên, chân trang. File layout.tsx đặt ở thư mục nào thì bao mọi trang bên trong thư mục đó.
Lồng nhau nghĩa là khung này nằm trong khung kia. Ở ví dụ bên phải, layout ngoài cùng nằm trong thư mục app, bắt buộc phải có, chứa thẻ html, body và thanh điều hướng. Layout thứ hai nằm trong thư mục demo, chỉ thêm khung giới hạn bề ngang cho các trang demo. Một trang demo vì vậy được bao bởi cả hai.
Lợi ích: khi chuyển từ trang demo này sang trang demo khác, hai layout không bị vẽ lại, chỉ phần nội dung thay đổi. Những gì đang có trong layout được giữ nguyên.
Ví dụ: đang gõ dở ở ô tìm kiếm trên menu, chuyển trang xong chữ vẫn còn.`,
    short: `Layout là khung bao quanh trang, thường chứa menu. Đặt ở thư mục nào thì bao các trang trong thư mục đó.
Các layout lồng được vào nhau: khung ngoài cùng cho cả web, khung bên trong cho từng khu vực.
Khi chuyển trang, chỉ nội dung thay đổi, khung giữ nguyên nên không mất những gì đang có trên đó.` },

  { type: "split", min: 1.5, title: "Server Component và Client Component",
    left: { h: "Server Component (mặc định)", items: ["Chạy trên server", "Không gửi code của nó xuống trình duyệt", "await dữ liệu trực tiếp", "Giữ được khóa bí mật", "Không dùng state, effect, onClick"] },
    right: { h: "Client Component (\"use client\")", items: ["Được tải xuống và chạy ở trình duyệt", "Dùng cho state, effect, sự kiện", "Dùng được API của trình duyệt", "Vẫn được render sẵn HTML trên server", "Code làm tăng dung lượng JS"] },
    note: "Câu hỏi để chọn: phần này có cần tương tác hoặc API trình duyệt không?",
    notes: `Đây là khái niệm mới và dễ nhầm nhất. Next.js chia component thành hai loại theo nơi chạy.
Server Component là mặc định, không cần khai báo gì. Nó chạy trên server và chỉ gửi kết quả hiển thị xuống, không gửi code. Vì vậy nó lấy dữ liệu trực tiếp được và dùng khóa bí mật an toàn. Đổi lại nó không nhớ được trạng thái và không bắt được sự kiện bấm nút.
Client Component là file có dòng "use client" ở đầu. Code của nó được gửi xuống trình duyệt, nên dùng được useState, useEffect, onClick.
Một hiểu nhầm phổ biến: Client Component không phải chỉ chạy ở trình duyệt. Server vẫn tạo HTML cho nó trước, sau đó trình duyệt tải JavaScript về để nó bấm được.
Cách chọn: phần này có cần bấm hay nhập không? Ví dụ tên và giá sản phẩm dùng Server Component, nút thêm vào giỏ dùng Client Component.`,
    short: `Next.js có hai loại component.
Server Component là mặc định, chạy trên server, không gửi code xuống trình duyệt. Nó lấy dữ liệu trực tiếp và giữ được khóa bí mật, nhưng không bắt được sự kiện.
Client Component có dòng "use client", dùng được state và onClick.
Lưu ý Client Component vẫn được server tạo HTML trước, rồi mới chạy ở trình duyệt.` },

  { type: "code", min: 1.5, title: "Ghép hai loại: đặt \"use client\" ở lá",
    bullets: ["Chỉ tách phần cần tương tác ra file riêng", "Props truyền từ server sang phải serialize được", "Không truyền được hàm thường", "Demo /components: xem tab Network"],
    code: "// page.tsx (Server Component)\nimport LikeButton from \"./LikeButton\";\n\nexport default async function Page() {\n  const post = await getPost(1);\n  return <>\n    <h1>{post.title}</h1>\n    <LikeButton likes={post.likes} />\n  </>;\n}\n// LikeButton.tsx bắt đầu bằng \"use client\"",
    notes: `Trong thực tế một trang thường dùng cả hai loại. "Đặt use client ở lá" nghĩa là: hình dung trang như một cái cây, trang là gốc, các nút nhỏ là lá. Ta chỉ ghi "use client" ở đúng thành phần nhỏ cần tương tác, không ghi ở đầu cả trang.
Ở code bên phải, trang vẫn là Server Component. Nó lấy bài viết rồi truyền số lượt thích xuống nút LikeButton. Chỉ LikeButton là Client Component.
Dữ liệu truyền từ server xuống client phải gửi qua mạng được, như số, chữ, danh sách. Không truyền được một hàm thông thường.
Lý do: thư viện nào file client import thì trình duyệt cũng phải tải. Ghi ở riêng nút bấm thì chỉ tải code của nút.`,
    short: `Một trang thường dùng cả hai loại. Nguyên tắc là chỉ ghi "use client" ở thành phần nhỏ cần tương tác, ví dụ nút thích, còn cả trang vẫn là Server Component.
Dữ liệu truyền từ server xuống client phải là dạng gửi được, như số hay chữ, không phải hàm.
Làm vậy thì trình duyệt tải ít JavaScript hơn.` },

  { type: "code", min: 1, title: "Lấy dữ liệu trong Server Component",
    bullets: ["Component là async, await ngay trong đó", "Không cần useEffect và state", "Gọi database hoặc API đều được", "Demo /posts: loading.tsx hiện skeleton"],
    code: "export default async function Page() {\n  const posts = await getPosts();\n  return (\n    <ul>\n      {posts.map(p => (\n        <li key={p.id}>{p.title}</li>\n      ))}\n    </ul>\n  );\n}",
    notes: `Trong React thuần, muốn hiện một danh sách ta phải làm nhiều việc: tạo state chứa dữ liệu, state đang tải, state lỗi, viết useEffect gọi fetch, rồi còn phải viết API ở backend để fetch gọi tới.
Với Server Component, vì nó chạy trên server nên ta khai báo component là hàm async rồi dùng await lấy dữ liệu ngay trong đó, có dữ liệu thì trả về giao diện luôn. Ta đọc thẳng database được, không cần viết API trung gian.
Trạng thái đang tải đã có loading.tsx lo, lỗi đã có error.tsx lo.
Nhìn code bên phải: một dòng await getPosts, sau đó dùng map để hiện danh sách. Demo dùng dữ liệu giả với độ trễ 1 giây, để thầy và các bạn thấy màn hình chờ và không phụ thuộc mạng.`,
    short: `Trong React thuần, lấy dữ liệu phải dùng useState, useEffect, fetch và thường viết thêm API.
Với Server Component, ta khai báo component là async rồi await dữ liệu ngay trong đó, có thể đọc thẳng database.
Màn hình chờ đã có loading.tsx, lỗi đã có error.tsx.` },

  { type: "table", min: 1.5, title: "Cache và làm mới dữ liệu", head: ["Cách viết", "Ý nghĩa"],
    rows: [
      ["fetch(url)", "Mặc định không cache"],
      ["cache: \"force-cache\"", "Lưu lại kết quả fetch"],
      ["next: { revalidate: 60 }", "Làm mới sau tối đa 60 giây"],
      ["revalidatePath(\"/actions\")", "Làm mới một đường dẫn sau khi ghi"],
      ["revalidateTag(\"posts\", \"max\")", "Làm mới dữ liệu gắn thẻ, trả bản cũ trong lúc đó"],
    ], note: "Hành vi cache mặc định đã đổi giữa các phiên bản: luôn đọc docs đúng bản đang dùng.",
    notes: `Cache là lưu lại kết quả đã lấy để lần sau dùng luôn, không phải lấy lại. Được cái là nhanh, đổi lại dữ liệu có thể bị cũ.
Từ Next.js 15, lệnh fetch mặc định không lưu lại. Muốn lưu thì phải ghi rõ: force-cache là lưu lại, revalidate 60 là lưu nhưng sau 60 giây thì lấy lại.
Cách làm mới thứ hai là làm mới ngay khi dữ liệu vừa thay đổi. revalidatePath làm mới dữ liệu của một đường dẫn. revalidateTag làm mới mọi dữ liệu được gắn cùng một nhãn.
Ví dụ: admin vừa sửa giá và muốn khách thấy ngay, thì gọi updateTag trong hàm lưu giá.
Next.js 16 còn có chế độ Cache Components, demo của nhóm em không bật. Cách cache thay đổi giữa các phiên bản, nên cần đọc tài liệu đúng phiên bản đang dùng.`,
    short: `Cache là lưu kết quả lại để lần sau dùng luôn. Nhanh hơn nhưng dữ liệu có thể cũ.
Từ Next.js 15, fetch mặc định không cache, muốn lưu phải ghi rõ.
Có hai cách làm mới: theo thời gian bằng revalidate, hoặc làm mới ngay sau khi sửa dữ liệu bằng revalidatePath, revalidateTag hay updateTag.` },

  { type: "code", min: 1.5, title: "Server Actions: ghi dữ liệu",
    bullets: ["Hàm chạy trên server, gọi từ form", "Không cần tự viết API route hay fetch", "Vẫn là endpoint công khai: phải kiểm tra quyền và dữ liệu", "Demo /actions: thêm một ghi chú"],
    code: "\"use server\";\n\nexport async function addNote(\n  form: FormData\n) {\n  const text = String(form.get(\"text\"));\n  if (!text.trim()) return;\n  notes.push(text);\n  revalidatePath(\"/actions\");\n}\n\n// page.tsx\n<form action={addNote}>…</form>",
    notes: `Từ đầu đến giờ em mới nói về đọc dữ liệu. Để ghi dữ liệu, Next.js có Server Actions.
Nhìn code: hàm có dòng "use server" sẽ chạy trên server, và form gắn thẳng hàm đó vào thuộc tính action. Không cần viết API, không cần fetch, không cần chặn sự kiện gửi form. Ghi xong thì gọi revalidatePath để danh sách cập nhật.
Cần nhớ: phía sau vẫn là một request POST, ai cũng có thể tự gửi. Vì vậy trong hàm phải kiểm tra đăng nhập, quyền và dữ liệu gửi lên.
Ví dụ: form chỉ cho chọn 1 đến 5 sao, nhưng người dùng vẫn gửi được số 1000, nên server phải kiểm tra lại.
Demo lưu ghi chú trong bộ nhớ cho đơn giản, khởi động lại server là mất.`,
    short: `Để ghi dữ liệu, Next.js có Server Actions. Ta viết một hàm có "use server" rồi gắn thẳng vào form, không cần tự viết API hay fetch.
Ghi xong thì gọi revalidatePath để trang cập nhật.
Cần nhớ ai cũng có thể gửi request đó, nên trong hàm phải kiểm tra đăng nhập, quyền và dữ liệu.` },

  { type: "code", min: 1, title: "next/image và next/font",
    bullets: ["Ảnh được đổi kích thước theo màn hình", "Mặc định xuất WebP, AVIF phải bật thêm", "Lazy-load, giữ chỗ để trang không nhảy", "Font được tự host, không gọi Google khi chạy"],
    code: "import Image from \"next/image\";\nimport { Geist } from \"next/font/google\";\n\nconst geist = Geist({ subsets: [\"latin\"] });\n\n<Image src=\"/big.jpg\" alt=\"Ảnh\"\n  width={2400} height={1600}\n  sizes=\"400px\" />",
    notes: `Next.js làm sẵn một số tối ưu mà trước đây phải tự làm. next/image đổi kích thước ảnh theo màn hình và xuất định dạng WebP, còn AVIF thì phải bật thêm. Ảnh chỉ tải khi sắp được nhìn thấy và được giữ chỗ trước để trang không bị giật.
next/font tải font về lúc build rồi tự phục vụ, khi chạy không phải gọi sang Google.
Ví dụ: điện thoại chỉ cần ảnh nhỏ thì next/image gửi ảnh nhỏ, không gửi ảnh gốc. Lát nữa demo em sẽ so sánh.`,
    short: `Next.js tối ưu sẵn ảnh và font.
next/image tự đổi kích thước ảnh theo màn hình, chỉ tải ảnh khi sắp nhìn thấy và giữ chỗ để trang không giật.
next/font tải font lúc build rồi tự phục vụ, không gọi sang Google khi chạy.` },

  { type: "cards", min: 1, title: "next/link, Metadata và Turbopack", cols: 3,
    items: [
      card("next/link", "Chuyển trang không tải lại toàn bộ. Bản production tải trước route khi link xuất hiện trên màn hình."),
      card("Metadata API", "Xuất metadata hoặc generateMetadata để đặt title, description, Open Graph cho từng trang."),
      card("Turbopack", "Bundler mặc định của Next.js 16 cho cả dev và build."),
    ],
    notes: `Ba công cụ nữa. next/link chuyển trang mà không tải lại toàn bộ, ở bản chính thức còn tải trước trang đích khi đường link xuất hiện trên màn hình.
Metadata API đặt tiêu đề và mô tả cho từng trang. Tiêu đề phụ thuộc dữ liệu, như tên sản phẩm, thì dùng hàm generateMetadata.
Turbopack là công cụ đóng gói code mặc định của Next.js 16.
Ví dụ: bấm vào một sản phẩm, menu giữ nguyên, tên tab đổi theo tên sản phẩm.`,
    short: `Còn ba công cụ nữa.
next/link chuyển trang mà không tải lại toàn bộ, lại còn tải trước trang đích nên bấm vào là hiện nhanh.
Metadata đặt tiêu đề và mô tả riêng cho từng trang, giúp SEO.
Turbopack là công cụ đóng gói code mặc định của Next.js 16.` },

  { type: "cards", min: 4, title: "Demo trực tiếp: render", cols: 2,
    items: [
      card("/rendering/ssg và /ssr", "F5 nhiều lần: SSG đứng yên, SSR đổi giờ mỗi lần."),
      card("/rendering/isr", "Đợi hơn 10 giây, F5 hai lần thì giờ mới đổi."),
      card("/rendering/csr", "Thấy Loading… trước; View Source không có giờ."),
      card("/streaming", "Khối nhanh hiện ngay, khối chậm hiện sau 3 giây."),
    ],
    notes: `CHUẨN BỊ TRƯỚC BUỔI: trong thư mục dự án chạy npm run build rồi npm start. Mở sẵn http://localhost:3000/demos, mở DevTools một lần và chọn Disable cache ở tab Network. Không dùng npm run dev.

Bước 1, ISR (30 giây). Làm: mở /rendering/isr, đọc to giờ. F5 một lần. Nói: "Giờ đứng yên vì đây là file tĩnh. Em để đó 10 giây và xem trang khác trước."
Bước 2, SSG (30 giây). Làm: mở /rendering/ssg, F5 ba lần. Nói: "Đây là giờ lúc em chạy build, F5 bao nhiêu lần cũng vậy."
Bước 3, SSR (30 giây). Làm: mở /rendering/ssr, F5 ba lần. Nói: "Cùng đoạn code hiện giờ, thêm force-dynamic thì giờ đổi mỗi lần vì server tạo lại trang."
Bước 4, CSR (1 phút). Làm: mở /rendering/csr, F5, chỉ vào chữ Loading. Bấm Ctrl+U và tìm chữ Loading. Nói: "HTML server gửi về chỉ có Loading, không có giờ. Giờ do JavaScript điền vào sau."
Bước 5, Streaming (45 giây). Làm: mở /streaming, F5. Nói: "Tiêu đề và khối xanh dương hiện ngay. Ba giây sau khối xanh lá mới tới, trong cùng lượt tải."
Bước 6, quay lại ISR (45 giây). Làm: mở /rendering/isr, F5 hai lần. Nói: "Lần đầu có thể vẫn là giờ cũ, lúc này server tạo bản mới ở phía sau. Lần thứ hai thì thấy giờ mới."

Nếu ISR đã hiện giờ mới ngay từ đầu thì server đã tạo lại trước đó, chỉ cần nói giờ đã đổi so với lúc nãy.`,
    short: `Em xin demo phần render, theo thứ tự sau.
ISR: ghi lại giờ, lát nữa quay lại.
SSG: F5 nhiều lần, giờ đứng yên vì là giờ lúc build.
SSR: F5 thì giờ đổi mỗi lần.
CSR: hiện Loading trước, rồi trình duyệt mới điền giờ.
Streaming: khối nhanh hiện ngay, khối chậm hiện sau 3 giây.
Quay lại ISR: F5 hai lần thì thấy giờ mới.` },

  { type: "cards", min: 6, title: "Demo trực tiếp: component và dữ liệu", cols: 3,
    items: [
      card("/components", "JS của Counter có trong Network, code đọc process.version thì không."),
      card("/posts", "Skeleton hiện trước, bấm một bài để xem route động."),
      card("/actions", "Thêm ghi chú, xem request POST."),
      card("/optimize", "So dung lượng hai ảnh."),
      card("/api/hello", "Xem JSON trả về."),
      card("/error-demo", "Bấm Gây lỗi, rồi mở URL không tồn tại."),
    ],
    notes: `Bước 1, Server và Client (1 phút 30). Làm: mở /components, bấm nút vài lần. Mở DevTools, tab Network, F5, bấm Ctrl+F và tìm "process.platform". Nói: "Dòng Node và hệ điều hành được tính trên server. Không file nào tải về chứa đoạn code đó, chỉ có kết quả." Sau đó tìm "đã bấm" để chỉ ra file JavaScript của nút đếm.
Bước 2, Posts (1 phút). Làm: bấm nút Demo trực tiếp trên menu rồi chọn Dynamic route, chỉ vào khung chờ. Bấm "Bài viết số 3". Nói: "Địa chỉ là /posts/3, một file [id] phục vụ mọi bài, và tên tab đổi theo tên bài." Gõ /posts/999 để cho thấy trang không tìm thấy.
Bước 3, Server Actions (1 phút). Làm: mở /actions, để tab Network, nhập "Xin chào seminar", bấm Thêm. Nói: "Có một request POST, danh sách cập nhật, trong dự án không có dòng fetch nào."
Bước 4, Ảnh (1 phút). Làm: mở /optimize, tab Network lọc Img, F5. Chỉ vào cột Size của big.jpg và của request _next/image. Nói: "Cùng một ảnh, bản gốc hơn 1 MB, bản qua next/image chỉ vài chục KB."
Bước 5, API (30 giây). Làm: mở /api/hello. Nói: "Đây là file route.ts, trả dữ liệu JSON thay vì giao diện."
Bước 6, Lỗi (1 phút). Làm: mở /error-demo, bấm Gây lỗi, chỉ vào menu vẫn còn, bấm Thử lại. Bấm "Mở một URL không tồn tại". Nói: "error.tsx chỉ thay phần bị lỗi, còn địa chỉ sai thì vào not-found.tsx."

Nếu thiếu giờ, bỏ bước 5 trước, rồi đến bước 4.`,
    short: `Tiếp theo là demo component và dữ liệu.
Components: nút bấm chạy ở trình duyệt, còn code trên server không bị gửi xuống.
Posts: hiện khung chờ, bấm vào một bài thì đường dẫn đổi theo id.
Actions: thêm ghi chú mà không cần viết API.
Optimize: cùng một ảnh, bản qua next/image nhẹ hơn nhiều.
API hello: trả về JSON.
Error demo: lỗi chỉ ảnh hưởng phần nội dung, menu vẫn dùng được.` },

  { type: "table", min: 2, title: "Khi nào dùng cái nào?", head: ["Tình huống", "Nên chọn"],
    rows: [
      ["Trang giới thiệu, tài liệu, nội dung ít đổi", "HTML tĩnh"],
      ["Dashboard, công cụ nội bộ, không cần SEO", "React SPA (Vite)"],
      ["Web công khai cần SEO và nhiều tương tác", "Next.js (SSG hoặc ISR)"],
      ["Dữ liệu theo người dùng, luôn mới, vẫn cần SEO", "Next.js SSR (kèm cache, streaming)"],
    ], note: "Cân nhắc kỹ khi backend nặng (nên tách riêng) hoặc đội chưa quen mô hình cache.",
    notes: `Tóm lại nên chọn gì. Nội dung ít đổi thì HTML tĩnh là đủ. Công cụ nội bộ, phải đăng nhập, không cần SEO thì React với Vite đơn giản hơn. Web công khai cần cả SEO lẫn tương tác thì dùng Next.js, ưu tiên SSG hoặc ISR. Cần dữ liệu riêng theo người dùng mà vẫn cần SEO thì dùng SSR, kèm cache và streaming.
Cần cân nhắc khi backend xử lý nặng, nên tách riêng, hoặc khi nhóm chưa quen cách cache.
Ví dụ: trang tuyển sinh dùng SSG, phần mềm chấm công dùng React với Vite, sàn bán hàng dùng Next.js.`,
    short: `Tóm lại, nên chọn theo nhu cầu.
Nội dung ít đổi thì HTML tĩnh là đủ. Công cụ nội bộ không cần SEO thì dùng React với Vite. Web công khai cần SEO và tương tác thì dùng Next.js với SSG hoặc ISR. Cần dữ liệu riêng theo người dùng thì dùng SSR.
Nên cân nhắc khi backend nặng hoặc nhóm chưa quen cách cache.` },

  { type: "end", min: 5, title: "Hỏi đáp", subtitle: "Cảm ơn đã lắng nghe",
    links: ["nextjs.org/docs", "nextjs.org/learn"],
    notes: `Phần trình bày của nhóm em đến đây là hết, em cảm ơn thầy và các bạn đã lắng nghe. Em xin mời thầy và các bạn đặt câu hỏi.

Nếu chưa ai hỏi, có thể tự mở đầu bằng một trong các câu sau.

SSR có nhanh hơn CSR không? Không chắc. SSR trả về HTML đã có nội dung, nhưng nếu backend chậm thì người dùng nhìn màn hình trắng lâu hơn. Có thể dùng streaming để cải thiện.
Có bắt buộc dùng Vercel không? Không. Chạy được bằng npm start trên server Node hoặc đóng gói Docker.
Middleware đâu rồi? Từ Next.js 16, file này đổi tên thành proxy.ts, dùng để chuyển hướng hoặc kiểm tra trước khi request vào trang.
Pages Router còn dùng được không? Còn, nhưng dự án mới nên dùng App Router.
Đã có backend riêng thì dùng Next.js được không? Được, Server Component gọi sang như một API bình thường.

Câu nào chưa chắc thì nói sẽ kiểm tra lại, đừng đoán.`,
    short: `Phần trình bày của nhóm em đến đây là hết. Em cảm ơn thầy và các bạn đã lắng nghe, và em xin mời thầy cùng các bạn đặt câu hỏi.` },
];

// Section numbers follow the table of contents: [part name, number of slides], starting at slide 3.
export const parts = ["Vấn đề", "Render", "App Router", "Component và dữ liệu", "Công cụ có sẵn", "Demo và kết luận"];
const sizes = [3, 6, 3, 5, 2, 3];
const numbers = sizes.flatMap((n, p) => Array.from({ length: n }, (_, k) => [p + 1, k + 1]));
export const slides = raw.map((s, i) => {
  const num = numbers[i - 2];
  return num ? { ...s, part: num[0], title: `${num[0]}.${num[1]} ${s.title}` } : s;
});
