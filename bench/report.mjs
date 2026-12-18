// Builds REPORT.md from results/results.json + results/analysis.md (hand-written conclusions).
import fs from "node:fs";

const d = JSON.parse(fs.readFileSync(new URL("./results/results.json", import.meta.url), "utf8"));
const analysis = fs.existsSync(new URL("./results/analysis.md", import.meta.url))
  ? fs.readFileSync(new URL("./results/analysis.md", import.meta.url), "utf8") : "_(chưa có phần phân tích)_";
const R = d.results;
const ms = (v) => `${Math.round(v)} ms`;
const kb = (v) => `${v.toFixed(1)} KB`;
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
const label = (r) => `**${r.id}** ${r.name}`;
const t = d.env.throttling;

const md = `# Báo cáo đo đạc: HTML tĩnh vs React SPA vs Next.js

Ngày đo: ${d.date.slice(0, 10)} · Số lần đo mỗi bản: ${d.runs} (lấy số trung vị) · Thời gian tải đồng thời: ${d.loadSeconds} giây

## 1. Mục tiêu

Trả lời câu hỏi: với **cùng một nội dung**, mỗi cách xây web cho kết quả thế nào, để rút ra khi nào nên dùng cái nào.

## 2. Bốn đối tượng được so sánh

Cùng một trang "Danh sách sản phẩm" gồm 50 sản phẩm, cùng HTML, cùng CSS, cùng metadata (title, description, viewport). Dữ liệu giả có độ trễ backend **500 ms**.

${table(["Mã", "Đối tượng", "Cách tạo nội dung", "URL đo"], [
  ["A", "HTML tĩnh", "Dữ liệu được ghi sẵn vào file HTML lúc build", "/a/"],
  ["B", "React SPA (Vite)", "HTML rỗng, trình duyệt tải JS rồi gọi API (500 ms) và vẽ", "/b/"],
  ["C", "Next.js SSG", "HTML tạo một lần lúc build (chờ 500 ms ở lúc build, không phải lúc người dùng truy cập)", "/ssg"],
  ["D", "Next.js SSR", "Server chờ 500 ms rồi tạo HTML ở mỗi request", "/ssr"],
])}

Mã nguồn nằm trong thư mục \`bench/\`. Chạy lại: \`cd bench && npm install && npm run build && npm run run && npm run report\`.

## 3. Phương pháp đo

- **Công cụ:** Lighthouse ${d.env.lighthouse} (hiệu năng, SEO) và autocannon (tải đồng thời).
- **Bản chạy:** bản build production của cả bốn bản. Không dùng chế độ dev.
- **Giả lập mạng và CPU:** phương thức \`devtools\` (áp dụng thật trên trình duyệt), độ trễ ${t.requestLatencyMs} ms, tải xuống ${t.downloadThroughputKbps} Kbps, tải lên ${t.uploadThroughputKbps} Kbps, CPU chậm ${t.cpuSlowdownMultiplier} lần. Tương đương mức "Fast 4G" của DevTools, thiết bị ${d.env.formFactor}.
- **Lặp lại:** ${d.runs} lần, chạy xen kẽ giữa các bản (A, B, C, D, A, B, …) để sai lệch theo thời gian ảnh hưởng đều. Bảng báo cáo trung vị.
- **Tải đồng thời:** 100 kết nối trong ${d.loadSeconds} giây vào từng URL (chỉ phần trang, không tính ảnh/JS phụ).
- **Nội dung có trong HTML thô:** tải trang bằng \`curl\` (không chạy JS) và tìm "Sản phẩm 50". Đây là điều trình thu thập dữ liệu đơn giản nhìn thấy.
- Cả hai server đều nén gzip.

### Môi trường

${table(["Mục", "Giá trị"], [
  ["Hệ điều hành", d.env.os], ["CPU", `${d.env.cpu} (${d.env.cores} luồng)`], ["RAM", `${d.env.ramGB} GB`],
  ["Node.js", d.env.node], ["Trình duyệt", d.env.chrome],
])}

Máy vừa chạy server, trình duyệt và công cụ đo cùng lúc, nên số tuyệt đối chỉ có ý nghĩa để so sánh **tương đối** giữa các bản.

## 4. Kết quả

### 4.1. Tốc độ tải trang (Lighthouse, trung vị)

${table(["Bản", "FCP", "LCP", "TBT", "Điểm Performance"], R.map((r) => [label(r), ms(r.fcp), ms(r.lcp), ms(r.tbt), r.perf.toFixed(0)]))}

FCP = lúc hiện nội dung đầu tiên. LCP = lúc hiện nội dung chính. TBT = thời gian luồng chính bị chặn (càng thấp càng tốt).

Độ dao động LCP giữa ${d.runs} lần đo (ms):

${table(["Bản", "Các lần đo"], R.map((r) => [label(r), r.lcpRuns.map((x) => Math.round(x)).join(", ")]))}

### 4.2. Dung lượng tải về

${table(["Bản", "JS", "Tổng", "Số request"], R.map((r) => [label(r), kb(r.scriptKB), kb(r.totalKB), String(r.requests)]))}

### 4.3. SEO và nội dung trong HTML thô

${table(["Bản", "Điểm SEO", "HTML thô có nội dung?", "Dung lượng HTML thô"], R.map((r) => [label(r), r.seo.toFixed(0), r.htmlHasContent ? "Có" : "**Không**", `${(r.htmlBytes / 1024).toFixed(1)} KB`]))}

### 4.4. Chịu tải (100 kết nối, ${d.loadSeconds} giây)

${table(["Bản", "Request/giây", "Độ trễ p50", "Độ trễ p99", "Lỗi"], R.map((r) => [label(r), r.rps.toFixed(0), `${r.p50} ms`, `${r.p99} ms`, String(r.errors)]))}

Bản B chỉ đo phần vỏ HTML tĩnh. Chi phí lấy dữ liệu của B nằm ở API riêng (cũng có độ trễ 500 ms), không nằm trong số này.

### 4.5. Công sức phát triển

${table(["Bản", "Số file tự viết", "Số dòng", "Thư viện chạy thật (npm)"], R.map((r) => [label(r), String(r.files), String(r.loc), String(r.deps)]))}

Chỉ là thước đo thô: đếm các file đã viết cho trang này, không tính file cấu hình do công cụ sinh ra.

## 5. Phân tích và kết luận

${analysis}

## 6. Hạn chế của phép đo

- Chạy trên localhost, một máy. Mạng và CPU là giả lập, không phải thiết bị thật.
- Trang đơn giản (chỉ chữ, không ảnh, không tương tác). Trang thật có nhiều JS hơn sẽ làm tăng chênh lệch giữa bản có và không có JS.
- Độ trễ backend 500 ms là con số giả định. Cache, CDN và vị trí server thật sẽ thay đổi kết quả của B và D.
- Độ trễ mạng giả lập của Chrome là mức sàn, không cộng dồn: một request không thể về sớm hơn mức này, nhưng độ chờ của server chồng lên chứ không cộng thêm vào. Vì vậy độ trễ 500 ms của backend được phản ánh đúng khi lớn hơn mức sàn (165 ms ở đây). Mức sàn 562 ms (Slow 4G) đã thử và nuốt mất độ trễ này, nên không dùng.
- Chênh lệch nhỏ (vài chục ms) nằm trong sai số, không nên diễn giải.
- Phiên bản có thể ảnh hưởng: kết quả áp dụng cho Next.js 16.5.3, React 19, Vite 7.
`;
fs.writeFileSync(new URL("./REPORT.md", import.meta.url), md);
console.log("REPORT.md written");
