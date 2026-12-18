// Single source of slide content for both the HTML and the PPTX builds.
import fs from "node:fs";

const bench = JSON.parse(fs.readFileSync(new URL("../bench/results/results.json", import.meta.url), "utf8"));
const R = Object.fromEntries(bench.results.map((r) => [r.id, r]));
const ms = (v) => `${Math.round(v)} ms`;
const kb = (v) => `${Math.round(v)} KB`;

export const slides = [
  { type: "title", title: "Next.js", subtitle: "Giới thiệu, demo và so sánh bằng số đo thực tế", tag: "Seminar · React Framework",
    notes: "Giới thiệu chủ đề. Mục tiêu: hiểu Next.js làm gì, và khi nào nên (hoặc không nên) dùng, dựa trên số đo thật." },

  { type: "cards", title: "Vấn đề của React thuần (CSR)", cols: 3,
    items: [
      { h: "1. Nhận HTML rỗng", t: "Trình duyệt chỉ nhận <div id=\"root\"></div>. Người dùng thấy trang trắng." },
      { h: "2. Tải và chạy JS", t: "Phải tải toàn bộ bundle, chạy React rồi mới biết vẽ gì." },
      { h: "3. Gọi API rồi mới vẽ", t: "Dữ liệu về sau cùng. Công cụ tìm kiếm đơn giản chỉ thấy HTML rỗng." },
    ],
    notes: "Đây là thứ tự xảy ra với SPA. Mỗi bước nối tiếp nhau nên người dùng phải chờ lâu hơn." },

  { type: "cards", title: "Next.js là gì?", cols: 2,
    items: [
      { h: "React framework", t: "Bạn vẫn viết component React như cũ." },
      { h: "Render linh hoạt", t: "Chọn SSG, SSR, ISR hay CSR cho từng trang." },
      { h: "Có sẵn công cụ", t: "Routing theo thư mục, tối ưu ảnh và font, SEO, API route." },
      { h: "Full-stack trong một dự án", t: "Giao diện và API cùng một codebase, deploy dễ." },
    ],
    notes: "Next.js = React + routing + render phía server + tối ưu, đóng gói sẵn." },

  { type: "table", title: "Các chế độ render", head: ["Chế độ", "HTML tạo khi", "Dùng cho"],
    rows: [
      ["SSG", "Lúc build", "Blog, trang giới thiệu, tài liệu"],
      ["SSR", "Mỗi request", "Dữ liệu theo người dùng, luôn mới"],
      ["ISR", "Build + làm mới định kỳ", "Tin tức, danh sách sản phẩm"],
      ["CSR", "Trong trình duyệt", "Dashboard sau đăng nhập"],
      ["Streaming", "Gửi từng phần", "Trang có phần dữ liệu chậm"],
    ], note: "Chọn riêng cho từng trang, không phải cả dự án.",
    notes: "Phần cốt lõi. Mở demo /rendering/ssg, ssr, isr để F5 cho người nghe thấy khác biệt." },

  { type: "table", title: "App Router: thư mục là đường dẫn", head: ["File", "URL / vai trò"],
    rows: [
      ["app/page.tsx", "/ (trang chủ)"],
      ["app/blog/[slug]/page.tsx", "/blog/hello (tham số động)"],
      ["app/layout.tsx", "Layout dùng chung, giữ nguyên khi chuyển trang"],
      ["app/blog/loading.tsx", "Giao diện chờ tự động"],
      ["app/api/hello/route.ts", "/api/hello (API trả JSON)"],
    ], note: "Không cần khai báo route: đặt file đúng chỗ là có URL.",
    notes: "Không cần react-router. Cấu trúc thư mục chính là bản đồ trang." },

  { type: "split", title: "Server Component và Client Component",
    left: { h: "Server Component (mặc định)", items: ["Chạy trên server", "Không gửi JS xuống trình duyệt", "Đọc DB hoặc API trực tiếp bằng await"] },
    right: { h: "Client Component (\"use client\")", items: ["Chạy trong trình duyệt", "Cần cho state, effect, onClick", "Chỉ dùng ở phần thật sự cần tương tác"] },
    note: "Quy tắc: đặt \"use client\" ở lá của cây component, càng nhỏ càng tốt.",
    notes: "Đây là khái niệm khó nhất. Dùng trang /components và DevTools Network để chứng minh." },

  { type: "code", title: "Lấy dữ liệu và Server Actions",
    bullets: ["Server Component dùng await trực tiếp, không cần useEffect", "Server Action: form gọi thẳng hàm trên server", "Không phải viết API route hay fetch"],
    code: "// Server Component\nexport default async function Page() {\n  const posts = await db.posts.findMany();\n  return <List posts={posts} />;\n}\n\n// Server Action\n\"use server\";\nexport async function addNote(form) {\n  notes.push(form.get(\"text\"));\n  revalidatePath(\"/actions\");\n}",
    notes: "Hai đoạn code này thay cho cả một lớp API và fetch phía client." },

  { type: "cards", title: "Tối ưu có sẵn", cols: 3,
    items: [
      { h: "next/image", t: "Tự đổi kích thước, định dạng WebP/AVIF, lazy-load." },
      { h: "next/font", t: "Font tải sẵn, không giật chữ khi mở trang." },
      { h: "next/link", t: "Prefetch trang kế tiếp, chuyển trang gần như tức thì." },
      { h: "Metadata API", t: "Khai báo title, description, Open Graph cho SEO." },
      { h: "Middleware / Proxy", t: "Chạy trước request: redirect, xác thực, đa ngôn ngữ." },
      { h: "Turbopack", t: "Bundler mới, khởi động và cập nhật khi dev rất nhanh." },
    ],
    notes: "Không cần đi sâu. Chỉ nhấn mạnh: những thứ này đi kèm sẵn." },

  { type: "cards", title: "Demo trực tiếp", cols: 3,
    items: [
      { h: "/rendering/ssg và /ssr", t: "F5 nhiều lần: SSG đứng yên, SSR đổi giờ mỗi lần." },
      { h: "/rendering/isr", t: "Giờ chỉ đổi sau 10 giây." },
      { h: "/components", t: "Server vs Client: so sánh JS trong tab Network." },
      { h: "/streaming", t: "Khối nhanh hiện trước, khối chậm hiện sau 3 giây." },
      { h: "/actions", t: "Gửi form không cần API route." },
      { h: "/benchmark", t: "Số đo thực tế của bốn cách làm web." },
    ],
    notes: "Chạy bản build: npm run build && npm start. Không chạy dev, vì SSG/ISR chỉ đúng ở bản build." },

  { type: "table", title: "Đo đạc: so sánh bốn cách làm cùng một trang", head: ["Mã", "Cách làm", "Nội dung được tạo ở"],
    rows: [
      ["A", "HTML tĩnh", "Lúc build (ghi sẵn vào file HTML)"],
      ["B", "React SPA (Vite)", "Trình duyệt, sau khi gọi API"],
      ["C", "Next.js SSG", "Lúc build"],
      ["D", "Next.js SSR", "Server, mỗi request"],
    ], note: `Trang 50 sản phẩm, backend giả chậm 500 ms. Lighthouse ${bench.runs} lần (trung vị), mạng giả lập giống Fast 4G, CPU chậm 4 lần.`,
    notes: "Cùng HTML, CSS và metadata cho cả bốn bản. Chỉ khác cách tạo nội dung." },

  { type: "chart", title: "Kết quả: tốc độ và dung lượng JS",
    labels: ["A HTML", "B SPA", "C SSG", "D SSR"],
    left: { title: "LCP (ms), thấp hơn là tốt hơn", values: ["A", "B", "C", "D"].map((k) => Math.round(R[k].lcp)) },
    right: { title: "JS tải về (KB), thấp hơn là tốt hơn", values: ["A", "B", "C", "D"].map((k) => Math.round(R[k].scriptKB)) },
    note: "LCP = lúc hiện nội dung chính.",
    notes: "HTML tĩnh nhanh nhất. SSG gần bằng nhưng mang thêm JS. SSR chậm vì phải chờ backend 500 ms." },

  { type: "stats", title: "Kết quả: SEO và chịu tải",
    items: [
      { v: R.B.htmlHasContent ? "Có" : "Không", l: "React SPA: nội dung có trong HTML thô?" },
      { v: "Có", l: "Next.js SSG và SSR: nội dung có sẵn trong HTML" },
      { v: `${Math.round(R.C.rps)}`, l: "Next.js SSG: request/giây" },
      { v: `${Math.round(R.D.rps)}`, l: "Next.js SSR: request/giây (backend chậm 500 ms)" },
    ], note: "Điểm SEO của Lighthouse là 100 cho cả bốn bản, nên điểm này không phát hiện được HTML rỗng của SPA.",
    notes: "Lưu ý quan trọng: điểm SEO 100 không chứng minh SPA tốt cho SEO." },

  { type: "cards", title: "Rút ra từ số đo", cols: 2,
    items: [
      { h: "HTML tĩnh thắng về tốc độ thuần", t: `LCP ${ms(R.A.lcp)}, ${kb(R.A.scriptKB)} JS. Nội dung không đổi thì không cần framework.` },
      { h: "Next.js SSG gần bằng HTML tĩnh", t: `LCP ${ms(R.C.lcp)}, nhưng mang ${kb(R.C.scriptKB)} JS để trang có thể tương tác.` },
      { h: "SPA chậm hơn và HTML rỗng", t: `LCP ${ms(R.B.lcp)}. Nhẹ hơn Next.js (${kb(R.B.scriptKB)} JS) nhưng không có nội dung trong HTML.` },
      { h: "SSR không tự động nhanh hơn CSR", t: `LCP ${ms(R.D.lcp)}, chậm hơn SPA khi backend chậm. Lợi thế là nội dung có sẵn trong HTML.` },
    ],
    notes: "Nói thẳng điều này: số đo không phải lúc nào cũng có lợi cho Next.js, và chính điều đó làm kết luận đáng tin." },

  { type: "table", title: "Khi nào dùng cái nào?", head: ["Tình huống", "Nên chọn"],
    rows: [
      ["Trang giới thiệu, tài liệu, nội dung ít đổi", "HTML tĩnh"],
      ["Dashboard, công cụ nội bộ, không cần SEO", "React SPA (Vite)"],
      ["Web công khai cần SEO và nhiều tương tác", "Next.js (SSG hoặc ISR)"],
      ["Dữ liệu theo người dùng, luôn mới, vẫn cần SEO", "Next.js SSR (kèm cache, streaming)"],
    ], note: "Cân nhắc kỹ khi: backend nặng (nên tách riêng), hoặc cần chạy tốt ngoài Vercel.",
    notes: "Slide kết luận. Quy tắc ngắn: tĩnh thì HTML, app thì SPA, cần SEO và tương tác thì Next.js." },

  { type: "end", title: "Hỏi đáp", subtitle: "Cảm ơn đã lắng nghe",
    links: ["nextjs.org/docs", "nextjs.org/learn", "Báo cáo đo đạc đầy đủ: bench/REPORT.md"],
    notes: "Mở phần hỏi đáp. Nếu bị hỏi SSR có nhanh hơn CSR không: không nhất thiết, tùy backend." },
];
