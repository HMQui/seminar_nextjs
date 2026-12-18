import Section from "@/components/landing/Section";
import Hero from "@/components/landing/Hero";
import Why from "@/components/landing/Why";
import Rendering from "@/components/landing/Rendering";
import RouterTree from "@/components/landing/RouterTree";
import ServerClient from "@/components/landing/ServerClient";
import Features from "@/components/landing/Features";
import When from "@/components/landing/When";

export default function Home() {
  return (
    <>
      <Hero />
      <Section id="why" eyebrow="01 · Vì sao" title="Trình duyệt nhận được gì khi mở trang?"
        intro="Cùng một giao diện, nhưng thứ tự xảy ra khác nhau. Chuyển qua lại để thấy.">
        <Why />
      </Section>
      <Section id="rendering" eyebrow="02 · Render" title="Một framework, nhiều cách tạo HTML"
        intro="Bạn chọn cách render cho từng trang, không phải cả dự án.">
        <Rendering />
      </Section>
      <Section id="router" eyebrow="03 · App Router" title="Thư mục chính là đường dẫn"
        intro="Không cần khai báo route. Đặt file đúng chỗ là có URL. Bấm từng file để xem.">
        <RouterTree />
      </Section>
      <Section id="components" eyebrow="04 · Server Components" title="Chỉ gửi JS khi thật sự cần"
        intro="Mặc định component chạy trên server và không tốn một byte JS ở trình duyệt. Thêm &quot;use client&quot; chỉ khi cần tương tác.">
        <ServerClient />
      </Section>
      <Section id="features" eyebrow="05 · Có sẵn" title="Những thứ bạn không phải tự dựng">
        <Features />
      </Section>
      <Section id="when" eyebrow="06 · Đánh giá" title="Khi nào dùng, khi nào không">
        <When />
      </Section>
    </>
  );
}
