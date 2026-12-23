# RULES — Quy tắc bắt buộc cho dự án SOGA Wedding

> Áp dụng cho **mọi** thay đổi trong repo, dù do người hay AI agent (Claude, Codex, Cursor...) thực hiện.
> Yêu cầu của khách nằm ở `docs/REQUIREMENTS.md`. File này quy định **cách làm** cho đúng yêu cầu đó.
> Từ khoá: **PHẢI** là bắt buộc, **KHÔNG ĐƯỢC** là cấm, **NÊN** là khuyến nghị mạnh.

---

## R0. Quy trình trước khi làm bất cứ việc gì

1. **PHẢI** đọc `docs/REQUIREMENTS.md` và xác định việc sắp làm thuộc mục nào (F1-F8, mục 6, mục 9...).
2. Việc **không có trong yêu cầu** thì **KHÔNG ĐƯỢC** tự làm. Hãy hỏi lại, hoặc ghi vào REQUIREMENTS mục 12 kèm nguồn (sale, khách hay GĐ) rồi mới làm.
3. Khi yêu cầu thay đổi, **PHẢI** sửa `docs/REQUIREMENTS.md` (và dòng nhật ký) **trước**, rồi mới sửa code.
4. Trước khi viết code Next.js, **PHẢI** đọc guide tương ứng trong `node_modules/next/dist/docs/`. Project dùng Next **16.4.6**, khác với kiến thức cũ (xem `AGENTS.md`).
5. Nếu rule ở đây mâu thuẫn với yêu cầu trong REQUIREMENTS, thì **REQUIREMENTS thắng**. Khi đó phải cập nhật lại rule.

---

## R1. Nội dung: không bịa đặt

- **KHÔNG ĐƯỢC** bịa giá, gói dịch vụ, giờ mở cửa, số năm hoạt động, số cặp đôi đã phục vụ, giải thưởng, chứng nhận, đối tác hay địa chỉ chi tiết.
  - Nếu thiếu thì dùng placeholder trung tính kèm comment `// TODO(content): <mô tả cần gì>`.
- **Tên riêng PHẢI đúng chính tả** (REQUIREMENTS mục 6): `SOGA Wedding`, `The Indoor Sanctuary`, `FW26/27`, `Lilac In Dreams`, `Concrete Silence`, `Tuxedo & Suit Lounge`.
- Slogan **"Điểm chạm của sự tinh tế"** giữ nguyên chữ.
- Feedback và tin tức mẫu **PHẢI** gắn cờ `sample: true` trong dữ liệu, **KHÔNG ĐƯỢC** dùng tên hay ảnh người thật, và **PHẢI** được thay trước khi đưa lên chính thức.
- Tên và SĐT cá nhân của người liên hệ (Lê Thành) **KHÔNG ĐƯỢC** hiển thị trên web. Chỉ dùng hotline doanh nghiệp.
- **Không để rớt 1 chữ xuống dòng cuối** ở mọi màn hình. Mọi chuỗi văn bản động (đoạn văn, tiêu đề, nhãn, caption) **PHẢI** đi qua `nb()` trong `lib/text.ts`. CSS `text-wrap: balance/pretty` trong `globals.css` là lớp bảo vệ thứ hai. Kiểm tra lại ở các độ rộng 360 / 390 / 768 / 1024 / 1280 / 1440 / 1920 / 2560px.
- Mọi chữ hiển thị là **tiếng Việt có dấu đầy đủ**, chuẩn Unicode NFC. Giọng văn tinh tế, tiết chế. Không viết hoa toàn câu để hô hào, không dùng emoji trong UI.

## R2. Một nguồn dữ liệu duy nhất

- Thông tin doanh nghiệp (tên, hotline, Zalo, Messenger, Facebook, Maps, địa chỉ, slogan) **PHẢI** nằm trong **một** file: `lib/site-config.ts`.
- Dữ liệu BST, dịch vụ, feedback, tin tức, video **PHẢI** nằm trong `content/` hoặc `lib/data/`, có kiểu TypeScript rõ ràng.
- **KHÔNG ĐƯỢC** gõ cứng số điện thoại, link hay tên BST trực tiếp trong component.
- Link chuẩn: `tel:0705050108` · `https://zalo.me/0705050108` · `https://m.me/sogawedding.danang` · `https://www.facebook.com/sogawedding.danang` · `https://maps.app.goo.gl/mWXfjQ46XZS3GcdT9`.

## R3. Thiết kế: Quiet Luxury / Korean Editorial

- **Màu:** chỉ dùng token trong REQUIREMENTS mục 7 (`ink`, `ivory`, `paper`, `cream`, `cement`, `cement-light`), khai báo trong `@theme` của `app/globals.css`.
  - **KHÔNG ĐƯỢC** dùng màu Tailwind mặc định (`blue-500`, `red-400`...) hay hex tuỳ tiện trong component.
  - **KHÔNG ĐƯỢC** dùng màu rực, gradient sặc sỡ hay neon.
  - Ngoại lệ: sắc lilac trầm, chỉ trong trang `lilac-in-dreams`; token `echo` (#7DD3FC), chỉ cho bóng chữ EchoText của slogan hero; màu nội bộ của `components/ui/ReflectiveCard.tsx` (thẻ ảnh Booking, REQUIREMENTS mục 12).
- **Chỉ giao diện sáng.** **KHÔNG ĐƯỢC** thêm dark mode. Phải xoá khối `prefers-color-scheme: dark` có sẵn từ template.
- **Định hướng style** đã chốt ở REQUIREMENTS mục 7 (Editorial Grid + Minimalist Monochrome + Exaggerated Minimalism). Tiêu đề **KHÔNG ĐƯỢC** dùng letter-spacing âm (dấu tiếng Việt dễ chồng).
- **Typography:**
  - tiêu đề dùng **serif mảnh** (weight 300-500);
  - nội dung dùng sans gọn;
  - font nạp qua `next/font` và **bắt buộc có subset `vietnamese`**;
  - không dùng chữ đậm 700+ cho tiêu đề lớn;
  - nên giãn chữ nhẹ (tracking) cho nhãn nhỏ viết hoa.
- **Bố cục:**
  - nhiều khoảng trắng, padding section rộng (gợi ý `py-24 md:py-32`);
  - ảnh lớn kiểu tạp chí, lưới so le;
  - góc vuông hoặc bo rất nhẹ (≤ 4px); ngoại lệ: card feedback `#cam-nhan` bo 20px, avatar tròn (REQUIREMENTS mục 12); thẻ ReflectiveCard ở Booking bo 24px, có đổ bóng (REQUIREMENTS mục 12);
  - không đổ bóng đậm.
- **Ảnh là nhân vật chính.** **KHÔNG ĐƯỢC** dùng icon minh hoạ màu mè, clip-art hay stock ảnh cưới Tây phương làm ảnh chính.
- **Chống AI slop:** tuân theo danh sách "Chống AI slop" ở REQUIREMENTS mục 7. Mỗi chi tiết trang trí phải mang thông tin hoặc phục vụ thao tác; nếu chỉ để "trông giống tạp chí" thì bỏ.
- **Nút:**
  - nút chính nền `ink`, chữ `ivory`;
  - nút phụ có viền mảnh;
  - chữ viết thường (sentence case), không in hoa giãn chữ;
  - không làm nút pill to tròn màu mè.

## R4. Chuyển động: nhẹ, ít, có chủ đích

- **PHẢI** dùng lại hệ `data-reveal` có sẵn trong `app/globals.css`. Class `is-revealed` do `components/ui/RevealObserver.tsx` gắn (đã xử lý trường hợp nội dung được gắn vào DOM muộn). Phần hero dùng `.hero-rise` / `.hero-fade` để hiện ngay khi tải trang. Chỉ dùng `up` (mờ dần + trượt ngắn) và `.reveal-zoom` nhẹ cho ảnh; `blur` được giữ để tương thích nhưng không còn làm mờ.
- **KHÔNG ĐƯỢC** dùng các hiệu ứng rườm rà: `flip`, nảy (bounce), xoay, parallax mạnh, chữ chạy, con trỏ chuột tuỳ biến, carousel tự chạy nhanh, hiệu ứng hạt hay pháo hoa.
  - Riêng `left`/`right` chỉ dùng tối đa một lần cho mỗi section.
  - **Đã chốt:** biến thể `flip` có sẵn trong CSS **không được dùng**.
  - **Ngoại lệ đã chốt:** carousel Dịch vụ (`components/sections/ServicesCarousel.tsx`) dùng chuyển động gắn với thao tác cuộn (trượt ngang + phóng ảnh). Chỉ dùng `transform`/`opacity`, có điểm dừng ở mỗi dịch vụ, và chuyển thẳng không chuyển động khi `prefers-reduced-motion`. Không nhân rộng kiểu này sang section khác.
  - **Ngoại lệ đã chốt:** thẻ BST dùng `components/ui/frosted-folder-lookbook.tsx`: bìa xoay quanh gáy (3D) chỉ khi người dùng bấm mở/đóng, lò xo giảm chấn tới hạn (không nảy), độ nghiêng theo chuột ≤ 4°. Không dùng kiểu xoay 3D này ở nơi khác.
  - **Ngoại lệ đã chốt:** carousel Feedback (`components/testimonials/TestimonialsCarousel.tsx`) tự trôi **chậm** (một vòng ≥ 40s), dừng khi hover/focus, có nút tạm dừng và mũi tên, đứng yên khi `prefers-reduced-motion`. Card được hover phóng nhẹ (≤ 1.03).
  - **Ngoại lệ đã chốt:** câu dẫn hero dùng `components/ui/ShinyText.tsx`: vệt sáng lướt qua chữ (chữ không di chuyển), ≥ 4s mỗi lượt, có nghỉ giữa các lượt, màu token `cement-light` → `ivory`. Không dùng cho chữ khác.
  - **Ngoại lệ đã chốt:** slogan hero dùng `components/ui/EchoText.tsx` đúng cấu hình gốc React Bits (bóng chữ theo con trỏ, nổ khi bấm, blur, nét 800, tracking âm), xem REQUIREMENTS mục 12. Chỉ dùng cho slogan hero, không nhân rộng.
  - **Ngoại lệ đã chốt:** ảnh trái Booking dùng `components/ui/ReflectiveCard.tsx` đúng cấu hình gốc React Bits (thẻ kim loại WebGL nghiêng 3D 12° và chói sáng theo con trỏ), xem REQUIREMENTS mục 12. Chỉ dùng ở đây, không nhân rộng.
  - **Ngoại lệ đã chốt:** 2 ảnh khung ở hero trôi lên xuống nhẹ (≤ 8px, chu kỳ ≥ 6s, không xoay), đứng yên khi `prefers-reduced-motion`.
  - **Ngoại lệ đã chốt:** dải ảnh Suit Lounge tự cuộn **chậm** (≥ 40s một vòng), dừng khi hover/focus, có nút tạm dừng, đứng yên khi `prefers-reduced-motion`. Thẻ ảnh giãn ngang khi hover (0.6-0.8s, easing mềm).
- Thời lượng 0.3-1.6s, easing mềm. **PHẢI** tôn trọng `prefers-reduced-motion`. CSS hiện tại đã xử lý, phần mới thêm cũng phải làm theo.
- **KHÔNG ĐƯỢC** thêm thư viện animation (framer-motion, GSAP...) nếu chưa ghi lý do vào REQUIREMENTS.

## R5. Kỹ thuật: Next.js 16 / React 19 / Tailwind v4 / antd 6

- **App Router.** Component là **Server Component mặc định**. Chỉ thêm `'use client'` ở component lá thật sự cần state hoặc event (form, lightbox, menu mobile, nút nổi). **KHÔNG ĐƯỢC** đặt `'use client'` ở `page.tsx` hay `layout.tsx` nếu không bắt buộc.
- `next.config.ts` đang bật `cacheComponents` và `partialPrefetching`. Trước khi dùng dữ liệu động, `cookies` hay `headers`, **PHẢI** đọc guide `cache-components` / `migrating-to-cache-components`.
- **Styling:** Tailwind v4 là chính. **antd chỉ dùng cho form** (Input, Select, DatePicker, Form) và **PHẢI** được theme bằng `ConfigProvider` theo token màu và font của R3, sao cho không lộ màu xanh mặc định của antd. Không dùng antd cho layout hay card.
  - Giữ thứ tự `@layer theme, base, antd, components, utilities`.
- **Ảnh:**
  - **PHẢI** dùng `next/image`, có `width`/`height` hoặc `fill` + `sizes`;
  - ảnh hero dùng `preload` + `fetchPriority="high"` (Next 16 đã deprecate `priority`); thêm mức `quality` mới thì phải khai báo trong `images.qualities` ở `next.config.ts`;
  - ảnh lưu ở `public/images/<nhóm>/`, tên file viết thường không dấu, nối bằng `-`;
  - **KHÔNG ĐƯỢC** hotlink ảnh từ Google Drive hay Facebook;
  - `alt` viết bằng tiếng Việt, có mô tả.
- **Video:**
  - KHÔNG tự phát kèm tiếng;
  - chỉ tải khi người dùng bấm hoặc khi video lọt vào khung nhìn;
  - có ảnh poster;
  - nhúng bên ngoài (YouTube, Facebook) thì dùng facade (ảnh + nút play).
- **Bản đồ:** iframe Google Maps có `loading="lazy"` và `title` tiếng Việt.
- **Form (F1):**
  - dùng Server Action (đọc `02-guides/forms.md`, `server-actions.md`);
  - kiểm tra dữ liệu ở **cả client và server**;
  - SĐT Việt Nam khớp `^0\d{9}$` sau khi bỏ khoảng trắng;
  - có trạng thái đang gửi, thành công và lỗi;
  - có honeypot chống spam;
  - **KHÔNG ĐƯỢC** gửi dữ liệu khách ra dịch vụ bên ngoài khi chưa có cấu hình trong `.env` và chưa ghi vào REQUIREMENTS.
- **SEO / metadata:**
  - `<html lang="vi">`;
  - mỗi trang có `metadata` riêng (title dạng `"<Trang> | SOGA Wedding"`, description tiếng Việt, Open Graph);
  - JSON-LD `LocalBusiness` chỉ chứa dữ liệu thật trong `site-config`;
  - **PHẢI** xoá metadata thừa của template ("Booking Homestay", "Generated by create next app").
- **Routes:** slug tiếng Việt không dấu, nối bằng `-`, đúng sitemap ở REQUIREMENTS mục 9. Thêm route mới thì **PHẢI** cập nhật mục 9.
- **Cấu trúc thư mục:** `app/` chứa route, `components/` chứa UI dùng chung (`components/ui`, `components/sections`), `lib/` chứa config và helper, `content/` chứa dữ liệu. Tên component viết PascalCase, mỗi file một component chính.
- TypeScript strict. Không dùng `any`. Không để `console.log` trong code đã hoàn tất.

## R6. Responsive và khả năng truy cập

- **Màn lớn không trống thừa:** dùng utility `container-x` (max-width theo biến `--container-max`, 90rem, nới lên 100rem từ 1920px). Từ 1920px, root font-size tự phóng theo màn hình. **KHÔNG ĐƯỢC** đặt max-width cứng bằng px cho khung nội dung.
- **Mobile-first.** **PHẢI** kiểm tra ở các độ rộng 360, 390, 768, 1024 và 1440px. Không được tràn ngang.
- Nút nổi (F2) **KHÔNG ĐƯỢC** che nút gửi form, menu hay nội dung chính trên mobile. Vùng chạm tối thiểu 44×44px. Mỗi nút có `aria-label` tiếng Việt.
- Tương phản chữ đạt WCAG AA. Chữ phụ trên nền sáng **PHẢI** dùng `cement-deep`. **KHÔNG ĐƯỢC** dùng `text-cement` trên ivory/paper/cream/lilac; `cement` chỉ dùng cho viền input và caption trên nền `ink`. Trên khối `ink`, chữ phụ dùng `cement-light` và focus ring đổi sang màu ngà.
- Có thể điều hướng bằng bàn phím và có focus ring rõ ràng (màu `ink`). Lightbox đóng được bằng phím `Esc` và giữ focus bên trong.

## R7. Hiệu năng

- Mục tiêu Lighthouse trên mobile: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95.
- Ảnh nén (WebP/AVIF qua `next/image`). Ảnh gốc trong `public/` nên ≤ 500KB/ảnh, riêng ảnh hero ≤ 1MB.
- Không tải script bên thứ ba (Facebook SDK, chat widget) khi chưa cần. Nút Zalo và Messenger chỉ là **link**, không nhúng SDK.

## R8. Định nghĩa "Xong" (Definition of Done)

Một việc chỉ được coi là xong khi đạt **tất cả** các điểm sau:

- [ ] Truy được về mục trong `docs/REQUIREMENTS.md`.
- [ ] Đúng R1-R7: không bịa nội dung, màu và font đúng token, chuyển động nhẹ, đúng tên riêng.
- [ ] `npm run lint` và `npm run build` chạy qua, không lỗi.
- [ ] Đã xem thực tế trên trình duyệt ở cả mobile và desktop.
- [ ] Mọi chỗ còn thiếu dữ liệu đều có `TODO(content|asset|integration)`.
- [ ] Nếu thay đổi phạm vi thì đã cập nhật REQUIREMENTS (mục 9, mục 12).

## R9. Trước khi gửi demo cho sale

- Rà lại toàn bộ `TODO(` và `sample: true`, rồi liệt kê cho sale biết những gì còn là nội dung mẫu.
- Kiểm tra cả 3 nút nổi (gọi, Zalo, Messenger) và link bản đồ đều mở đúng.
- Điền vào phiếu: Dev phụ trách, Trạng thái demo, Link demo, Trạng thái gửi sale.
