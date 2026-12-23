# YÊU CẦU DỰ ÁN — SOGA Wedding (Phiếu DEV 115)

> **Nguồn:** `soga-wedding.pdf`, tức Phiếu DEV 115 (sale ghi).
> **Vai trò của file:** đây là nguồn sự thật duy nhất về yêu cầu của khách. Mọi tính năng, nội dung hay thiết kế đều phải truy được về một mục trong file này.
> **Muốn đổi yêu cầu:** sửa file này trước (kèm dòng trong mục 12 "Nhật ký thay đổi"), rồi mới sửa code. Xem `docs/RULES.md`.

Ký hiệu dùng trong file:

- **[PHIẾU]**: lấy nguyên văn hoặc sát nghĩa từ phiếu. Không được tự ý thay đổi.
- **[SUY RA]**: dev suy ra từ phiếu để triển khai. Được phép điều chỉnh nhưng phải ghi lý do.
- **[THIẾU]**: phiếu để trống hoặc chưa có. Không được tự bịa, phải dùng placeholder và gắn `TODO(content)`.

---

## 1. Thông tin phiếu (quản lý nội bộ)

| Trường | Giá trị |
|---|---|
| STT phiếu | **115** [PHIẾU] |
| Dev phụ trách | [THIẾU], dev tự điền vào ô vàng của phiếu |
| Trạng thái demo | [THIẾU], dev chọn trên phiếu |
| Link demo | [THIẾU], dev dán link khi deploy xong |
| Trạng thái gửi sale | [THIẾU]. Khi chọn "Xong - chờ sale gửi" thì phiếu tự đóng |
| Ngày giao hồ sơ | [THIẾU] |
| Sale phụ trách | Tú Thông [PHIẾU] |
| Mã DN (file sale) | DN0031 [PHIẾU] |
| Hạn giao demo | [THIẾU]. Phiếu nhắc: **"SALE GHI HẠN"** |
| Ngày gửi khách | [THIẾU] |
| Phản hồi của khách | [THIẾU] |
| Ưu tiên (GĐ chọn) | [THIẾU] |
| Khách đồng ý xem demo? | [THIẾU] |

> Dev phải điền 3 ô vàng trên phiếu gốc: **Dev phụ trách**, **Trạng thái demo**, **Link demo**. Ngoài ra còn ô **Trạng thái gửi sale**. Việc này làm trên phiếu của sale, không phải trong code.

---

## 2. Thông tin doanh nghiệp

| Trường | Giá trị |
|---|---|
| Tên doanh nghiệp | **SOGA Wedding - Chụp Ảnh Cưới Đà Nẵng** [PHIẾU] |
| Tên thương hiệu hiển thị | **SOGA Wedding** (logo chữ "SOGA") [SUY RA] |
| Ngành | Studio [PHIẾU] |
| Tỉnh / TP | Đà Nẵng [PHIẾU] |
| Showroom | **142 Núi Thành**, Đà Nẵng [PHIẾU, lấy từ mục USP]. Phường/quận: [THIẾU], cần đối chiếu Google Maps |
| Người liên hệ | Lê Thành [PHIẾU], chỉ dùng nội bộ, **không** hiển thị trên web |
| SĐT / Zalo | **0705050108** [PHIẾU] |
| Facebook Page | https://www.facebook.com/sogawedding.danang [PHIẾU, đã bỏ tham số `?_rdc=1&_rdr#`] |
| Google Maps | https://maps.app.goo.gl/mWXfjQ46XZS3GcdT9 [PHIẾU] |
| Website hiện tại | [THIẾU], phiếu để trống |
| Website tham khảo khách thích | [THIẾU], phiếu để trống |
| Logo (Drive) | https://drive.google.com/drive/folders/1rJGNR4UY2Jcuoeb_xKm3Q0ooKCTngGZv?usp=drive_link [PHIẾU] |
| Ảnh / tư liệu (Drive) | https://drive.google.com/drive/folders/1Exv1UnlxZRXtV0qkofHuargjrixtfdgO?usp=drive_link [PHIẾU] |

**Link liên hệ suy ra để dùng cho nút nổi** [SUY RA]:

- Gọi: `tel:0705050108`. Hiển thị dạng `0705 050 108`.
- Zalo: `https://zalo.me/0705050108`
- Messenger: `https://m.me/sogawedding.danang`

---

## 3. Mục tiêu website

**Đặt lịch / nhận tư vấn** [PHIẾU].

Hệ quả [SUY RA]:

- Mọi trang đều phải có đường dẫn rõ ràng tới **form đặt lịch** và **nút liên hệ nổi** (gọi, Zalo, Messenger).
- Chỉ số thành công của demo: khách vào là thấy ngay thẩm mỹ cao cấp, và cần tối đa **2 thao tác** để bắt đầu đặt lịch hoặc liên hệ.
- Không làm giỏ hàng, không thanh toán online, không có tài khoản người dùng. Phiếu không yêu cầu những thứ này.

---

## 4. Khách hàng mục tiêu [PHIẾU]

- Các cặp đôi sắp cưới tại **Đà Nẵng**, khoảng **24-32 tuổi**.
- Có gu thẩm mỹ, thích phong cách **Hàn Quốc tinh tế, tối giản, không phô trương**.
- Phân khúc **tầm trung đến cao**.

Hệ quả [SUY RA]: thiết kế **mobile-first** (nhóm này chủ yếu xem trên điện thoại, đến từ Facebook hoặc Zalo). Giọng văn lịch sự, tinh tế, xưng "SOGA" với "bạn" hoặc "cô dâu, chú rể". Không dùng văn bán hàng hô hào kiểu "SALE SỐC", "GIẢM NGAY", không lạm dụng emoji.

---

## 5. Định vị và điểm khác biệt (USP) [PHIẾU]

1. Định vị: **"Quiet Luxury & Korean Editorial hàng đầu tại Đà Nẵng"**.
2. Slogan: **"Điểm chạm của sự tinh tế"** (giữ nguyên chữ, không viết lại).
3. Ra concept **theo bộ sưu tập theo mùa**: *Lilac In Dreams*, *Concrete Silence*.
4. Có **khu Tuxedo & Suit Lounge riêng cho chú rể** (ít studio có).
5. **Showroom mặt tiền đẹp ở 142 Núi Thành**.
6. **Lịch chụp kín.** Thể hiện bằng thông điệp khuyến khích đặt sớm. **Không** bịa con số cụ thể như "đã kín 30 ngày" hay "500+ cặp đôi".

---

## 6. Sản phẩm / dịch vụ chính [PHIẾU]

| # | Dịch vụ | Chi tiết từ phiếu |
|---|---|---|
| 1 | **Chụp ảnh cưới tại studio theo bộ sưu tập** | BST **The Indoor Sanctuary FW26/27** gồm 2 concept: **Lilac In Dreams** và **Concrete Silence** |
| 2 | **Cho thuê váy cưới** | — |
| 3 | **Tuxedo & Suit Lounge cho chú rể** | Vest, tuxedo, phụ kiện, giày da |
| 4 | **Makeup và làm tóc cô dâu** | — |
| 5 | **Dịch vụ ngày cưới** | Makeup, váy cưới cho lễ và tiệc |

**Viết đúng chính tả các tên riêng**, giữ nguyên hoa/thường và ký tự đặc biệt:
`SOGA Wedding` · `The Indoor Sanctuary` · `FW26/27` · `Lilac In Dreams` · `Concrete Silence` · `Tuxedo & Suit Lounge`.

Bảng giá, gói dịch vụ, giờ mở cửa và phần giới thiệu đều là **[THIẾU]** (ô "Nội dung sẵn có" trong phiếu để trống). Không được bịa giá. Dùng nút "Liên hệ để nhận báo giá" hoặc "Nhận tư vấn".

---

## 7. Màu sắc và phong cách [PHIẾU]

- **Bảng màu trung tính sang trọng:** đen, trắng ngà, be kem, xám xi măng.
- **Logo:** chữ SOGA màu đen trên nền trắng.
- **Phong cách:** Quiet Luxury / Korean Editorial, cụ thể:
  - nhiều khoảng trắng;
  - chữ mảnh, **tiêu đề dùng font serif**;
  - **ảnh lớn kiểu tạp chí**;
  - **chuyển động nhẹ**.
- **Tránh:** màu rực và hiệu ứng rườm rà.

Token thiết kế chuẩn hoá [SUY RA]. Đây là giá trị duy nhất được dùng, khai báo trong `app/globals.css`:

| Token | Hex | Dùng cho |
|---|---|---|
| `ink` | `#111111` | chữ chính, logo, nút chính |
| `ivory` | `#FAF8F3` | nền chính (trắng ngà) |
| `paper` | `#FFFFFF` | nền logo, card |
| `cream` | `#EDE6DA` | nền section xen kẽ, đường kẻ (be kem) |
| `cement` | `#8E8C87` | chữ phụ, caption, viền đậm (xám xi măng) |
| `cement-light` | `#D6D3CD` | viền nhạt, divider |
| `echo` | `#7DD3FC` | **chỉ** màu bóng chữ của EchoText ở slogan hero (ngoại lệ, mục 12). Không dùng nơi khác |
| `cement-deep` | `#66645F` | **chữ phụ** (eyebrow, caption, đoạn dẫn, nhãn form): bản đậm của `cement`, đạt AA trên ivory 5.57 / paper 5.91 / cream 4.77 (RULES R6) |

- **Vai trò của `cement` gốc** (#8E8C87 chỉ đạt 3.17 trên ivory, 2.71 trên cream): **không** dùng làm chữ trên nền sáng. Chỉ dùng cho viền ô nhập trên ivory/paper (≥ 3:1) và caption trên khối `ink` (5.62). `cement-light` chỉ là divider trang trí.

**Định hướng style** [SUY RA, đối chiếu thư viện style UI]:

| Mức | Style | Áp dụng |
|---|---|---|
| Chính | Editorial Grid / Magazine | Ngôn ngữ chủ đạo: lưới so le, ảnh lớn, trích dẫn kiểu pull-quote, chú thích ảnh chữ nhỏ, danh mục dạng mục lục. Không page-flip, không parallax mạnh |
| Chính | Minimalist Monochrome | Hệ nền đen trên ngà, đường kẻ mảnh, nút đen góc vuông, form, header/footer |
| Chính (hero + tên concept) | Exaggerated Minimalism | Slogan và tên concept cỡ lớn, serif mảnh 300-500, letter-spacing ≥ 0 (để dấu tiếng Việt không chồng). Không nét 900, không tracking âm |
| Bổ trợ | Hero-Centric | Chỉ hero trang chủ: ảnh concept lớn + nút "Đặt lịch" |
| Bổ trợ | Micro-interactions | Hover/press 200-400ms, lightbox, form điền sẵn, video chỉ tải khi bấm |
| Nền tảng | Accessible & Ethical | Vùng chạm 44px, focus rõ, alt tiếng Việt, tương phản AA |

- **Mood theo concept:** khai báo trong dữ liệu theo slug. *Lilac In Dreams* dùng tím nhạt, *Concrete Silence* dùng cream/cement. Màu tím không lan ra nơi khác.
- **Tuxedo & Suit Lounge** dùng khối nền `ink`, chữ ngà, tạo cảm giác nam tính khác phần cô dâu.
- **Chống "AI slop"** (rà theo checklist ui-taste): **không** đánh số section 01, 02… khi số không mang thứ tự thật; **không** đặt eyebrow lặp lại tiêu đề; tiêu đề gọi đúng tên sự vật (tên BST, tên dịch vụ, địa chỉ) thay vì khẩu hiệu chung chung; **không** đưa thuật ngữ định vị nội bộ ("Quiet Luxury", "Korean Editorial") ra giao diện; **không** dùng chữ xoay dọc, drop cap, dấu ngoặc kép khổng lồ (ngoại lệ: card feedback `#cam-nhan`, xem mục 12), nút play tròn có blur, lưới thẻ giống hệt nhau. Nút viết thường (sentence case), chữ in hoa giãn chỉ dùng cho nhãn dữ liệu rất nhỏ. Chuyển động chỉ một kiểu: hiện mờ dần và trượt ngắn, không blur. **Ngoại lệ:** carousel Feedback (`#cam-nhan`) tự trôi chậm (xem mục 12); câu dẫn hero (lịch kín) có một vệt sáng lướt chậm; slogan hero dùng EchoText đúng cấu hình gốc React Bits: bóng chữ màu `echo`, nét 800, blur, theo con trỏ, nổ khi bấm (xem mục 12); carousel Dịch vụ (`#dich-vu`) được trượt ngang + phóng ảnh nhỏ thành ảnh lớn theo thao tác cuộn; thẻ BST (`#bo-suu-tap`) dùng hiệu ứng bìa hồ sơ (bìa xoay quanh gáy, ảnh trượt ra) khi người dùng bấm mở (xem mục 12); ảnh trái section Booking (`#dat-lich`) thay bằng thẻ kim loại ReflectiveCard đúng cấu hình gốc React Bits (WebGL, nghiêng 3D theo con trỏ, chói sáng, bo 24px, chữ thẻ mẫu) (xem mục 12).
- **Tránh:** Parallax Storytelling, Kinetic Typography, Dark Mode toàn trang, Social Proof dạng đếm số, Vintage/grain, Soft UI.

- Riêng trang concept *Lilac In Dreams* được dùng thêm **một** sắc tím nhạt rất trầm (`#CFC6D6` hoặc nhạt hơn) làm điểm nhấn nền, lấy cảm hứng từ ảnh. Không dùng màu này ở nơi khác.
- **Chỉ dùng giao diện sáng.** Bỏ chế độ dark mode tự động có sẵn trong template.
- Font [SUY RA], bắt buộc có **subset `vietnamese`**:
  - tiêu đề: serif mảnh, ví dụ *Cormorant Garamond* (300-500);
  - nội dung: sans gọn, ví dụ *Be Vietnam Pro* (300-500).

---

## 8. Chức năng cần có [PHIẾU]

| # | Chức năng (theo phiếu) | Triển khai [SUY RA] | Mức |
|---|---|---|---|
| F1 | **Form đặt lịch tư vấn / hẹn thử váy** | Trang `/dat-lich` và form rút gọn đặt ở cuối các trang chính | BẮT BUỘC |
| F2 | **Nút gọi hotline + Zalo + Messenger nổi** | Component nổi xuất hiện trên mọi trang, góc phải dưới, không che nội dung chính | BẮT BUỘC |
| F3 | **Trang Bộ sưu tập dạng lookbook theo từng concept** | `/bo-suu-tap` (danh sách) và `/bo-suu-tap/[slug]` (lookbook từng concept) | BẮT BUỘC |
| F4 | **Trang Tuxedo & Suit Lounge** | `/tuxedo-suit-lounge` | BẮT BUỘC |
| F5 | **Gallery video ngắn** | Section hoặc trang `/video`. Video dọc kiểu reels, chỉ tải khi bấm (lazy) | BẮT BUỘC |
| F6 | **Feedback dâu rể** | Section cảm nhận khách hàng | BẮT BUỘC |
| F7 | **Bản đồ showroom** | Nhúng Google Maps, đặt trong `/lien-he` và footer hoặc trang chủ | BẮT BUỘC |
| F8 | **Mục tin tức / concept mới** | `/tin-tuc` và `/tin-tuc/[slug]` | BẮT BUỘC |

### 8.1 Chi tiết form đặt lịch (F1) [SUY RA]

| Trường | Kiểu | Bắt buộc |
|---|---|---|
| Họ và tên | text | Có |
| Số điện thoại / Zalo | tel, kiểm tra định dạng số Việt Nam (10 số, bắt đầu bằng 0) | Có |
| Nhu cầu | chọn: Chụp ảnh cưới · Thử váy cưới · Tuxedo & Suit · Makeup & tóc · Dịch vụ ngày cưới · Khác | Có |
| Concept quan tâm | chọn: Lilac In Dreams · Concrete Silence · Chưa chọn | Không |
| Ngày hẹn mong muốn | date, không cho chọn ngày đã qua | Không |
| Ngày cưới dự kiến | date / tháng | Không |
| Ghi chú | textarea | Không |
| Đồng ý liên hệ: "Tôi đồng ý để SOGA liên hệ xác nhận lịch; thông tin được bảo mật." | checkbox, phải tick mới gửi được (kiểm tra cả client và server) | Có |

- Hiển thị lỗi bằng tiếng Việt ngay dưới từng trường. Gửi thành công thì báo "SOGA sẽ liên hệ bạn trong thời gian sớm nhất".
- **Bản demo:** gửi qua Server Action, kiểm tra dữ liệu ở server, chưa gửi ra dịch vụ ngoài. Nơi nhận dữ liệu thật (email, Google Sheet, CRM) là [THIẾU], gắn `TODO(integration)`.

### 8.2 Trang Bộ sưu tập / lookbook (F3) [SUY RA]

- Tên bộ sưu tập là "The Indoor Sanctuary FW26/27", gồm 2 concept. Mỗi concept có slug riêng: `lilac-in-dreams`, `concrete-silence`.
- Bố cục lookbook kiểu tạp chí: ảnh tràn màn hình, lưới so le, chú thích chữ nhỏ, lightbox để xem ảnh lớn.
- Cuối mỗi concept có nút "Đặt lịch chụp concept này", mở form và tự điền sẵn concept.

### 8.3 Trang Tuxedo & Suit Lounge (F4) [SUY RA]

- Giới thiệu đây là khu riêng cho chú rể. Đây là USP, cần nhấn mạnh rằng ít studio có.
- Các nhóm: Vest · Tuxedo · Phụ kiện · Giày da [PHIẾU].
- Có nút "Đặt lịch thử đồ cho chú rể".

---

## 9. Cấu trúc trang (sitemap) [SUY RA từ mục 6 và 8]

### 9.1 Giai đoạn hiện tại: landing page 1 trang (đã chốt 2026-12-22)

Mọi section nằm trên `/`, điều hướng bằng anchor. Thứ tự, nền và khoảng cách dọc (desktop / mobile):

| # | Section | Anchor | Nền | Padding dọc | Chức năng |
|---|---|---|---|---|---|
| 1 | Hero + slogan (vừa 1 màn hình): ảnh nền toàn khung, chữ trái, 2 ảnh khung trắng bên phải | `#top` | ảnh + lớp phủ ink | 88 / 52px (phần chữ) | — |
| 2 | BST The Indoor Sanctuary FW26/27, 2 thẻ thẳng hàng, mỗi thẻ là một bìa hồ sơ nhựa mờ: mở ra thì 4 ảnh trượt ra bàn, bấm ảnh mở lookbook lightbox. Desktop: mỗi thẻ cao đúng 1 màn hình (trừ header) | `#bo-suu-tap` | paper | 96 / 72px | F3 |
| 3 | 5 dịch vụ chính: carousel ghim theo cuộn (1 ảnh lớn trái, dải ảnh nhỏ ngang, chữ của dịch vụ đang chọn ở góc dưới phải) | `#dich-vu` | cream | ghim 1 màn hình, cuộn ~110svh mỗi dịch vụ | — |
| 4 | Tuxedo & Suit Lounge (khối tối): dải ảnh dọc tự chạy bên trái, tiêu đề + đoạn dẫn + nút đặt lịch, hàng 3 thẻ ảnh lớn giãn ngang khi hover | `#suit-lounge` | ink | 112 / 72px | F4 |
| 5 | Video ngắn, 3 reel 9:16, chỉ tải khi bấm | `#video` | paper | 104 / 64px | F5 |
| 6 | Feedback dâu rể (đề xuất thật trên Facebook): tiêu đề trái, hàng card tự trôi chậm từ phải sang trái, thanh tiến trình + mũi tên + nút tạm dừng ở dưới | `#cam-nhan` | cream | 96 / 60px | F6 |
| 7 | Showroom + Google Maps | `#showroom` | ivory | 96 / 60px | F7 |
| 8 | Form đặt lịch rút gọn | `#dat-lich` | paper | 112 / 72px | F1 |
| 9 | Footer | — | ink | 64 / 48px | — |

Ngoài ra còn có nút liên hệ nổi (F2) trên toàn trang. Khoảng cách từ tiêu đề section tới nội dung: 48px desktop / 32px mobile. Grid gap: 28-32px desktop / 16px mobile.
Phân bổ ảnh: xem `content/home.ts` (ảnh đã chọn được copy từ `public/images/library/` vào từng thư mục nhóm).

### 9.2 Giai đoạn sau: tách trang con (chưa làm)

```
/                          Trang chủ: hero, slogan, BST nổi bật, dịch vụ, Suit Lounge, video, feedback, showroom/bản đồ, CTA đặt lịch
/bo-suu-tap                Danh sách BST theo mùa (The Indoor Sanctuary FW26/27)
/bo-suu-tap/[slug]         Lookbook: lilac-in-dreams, concrete-silence
/dich-vu                   Dịch vụ: váy cưới, makeup & tóc, dịch vụ ngày cưới (mỗi mục một section, có anchor)
/tuxedo-suit-lounge        Trang riêng cho chú rể
/video                     Gallery video ngắn
/tin-tuc                   Tin tức / concept mới
/tin-tuc/[slug]            Bài viết
/lien-he                   Địa chỉ showroom, bản đồ, hotline, Zalo, Messenger, Facebook
/dat-lich                  Form đặt lịch tư vấn / hẹn thử váy
```

Thành phần dùng chung: Header (logo SOGA, menu, nút "Đặt lịch"; trong suốt trên hero, xem mục 12), Footer (địa chỉ, hotline, Facebook, bản đồ thu nhỏ), nút liên hệ nổi (F2).

---

## 10. Ngôn ngữ và nội dung

- **Ngôn ngữ: chỉ tiếng Việt** [PHIẾU]. `<html lang="vi">`. Không làm chuyển đổi ngôn ngữ.
- Tên riêng tiếng Anh của BST và dịch vụ (mục 6) giữ nguyên tiếng Anh, vì đó là thương hiệu.
- Ảnh và logo: lấy từ 2 thư mục Drive ở mục 2. Khi chưa tải được thì dùng ảnh tạm, gắn `TODO(asset)`. Hiện có `public/images/temp-logo.png` là logo tạm.
- **Feedback dâu rể:** đã có **11 đề xuất thật** từ trang Facebook của SOGA (ảnh chụp do người phụ trách dự án cung cấp, 2026-12-22), lưu trong `content/home.ts` với `sample: false`, `source: 'facebook'`. Hiển thị tên như trên Facebook, **không** dùng ảnh đại diện (chỉ chữ cái đầu). Trích đoạn được rút gọn bằng "…", giữ nguyên lời khách; bỏ emoji (RULES R1), bỏ chi tiết nhắc tên người liên hệ "Thành" (RULES R1) và các câu so sánh giá. Cần sale xác nhận khách đồng ý cho trích lên website: `TODO(content)`.
- **Tin tức:** chưa có bài thật [THIẾU]. Bản demo dùng 2-3 bài mẫu giới thiệu 2 concept, gắn `SAMPLE`.

---

## 11. Những mục phiếu còn trống, cần sale bổ sung

1. Hạn giao demo (phiếu nhắc "SALE GHI HẠN").
2. Khách đã đồng ý xem demo chưa.
3. Website hiện tại, nếu có.
4. Website tham khảo khách thích.
5. Nội dung sẵn có: giới thiệu, bảng giá, giờ mở cửa.
6. Lưu ý và những điều khách muốn tránh.
7. Mức ưu tiên do GĐ chọn.
8. Nơi nhận dữ liệu form: email, Google Sheet hay Zalo OA.
9. Video ngắn (file hoặc link), địa chỉ đầy đủ có phường. Feedback thật đã có (mục 10), chỉ cần xác nhận khách đồng ý cho trích.

---

## 12. Nhật ký thay đổi yêu cầu

| Ngày | Người đổi | Nội dung thay đổi | Nguồn (sale / khách / GĐ) |
|---|---|---|---|
| 2026-12-22 | Dev (khởi tạo) | Tạo tài liệu từ Phiếu DEV 115 | Phiếu PDF |
| 2026-12-22 | Dev | Demo làm dạng **landing 1 trang** (mục 9.1). Trang con ở mục 9.2 để giai đoạn sau. F8 (tin tức) chưa có trên landing | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Thêm token `cement-deep #6E6C67` cho chữ phụ cỡ nhỏ, để đạt tương phản AA | RULES R6 |
| 2026-12-22 | Dev | Lookbook (F3) mở dạng lightbox ngay trên trang. Nút "Đặt lịch chụp concept này" tự điền concept vào form | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Video (F5): chưa có video thật, tạm trình chiếu ảnh dạng reel. Điền `videoSrc` trong `content/home.ts` là tự chuyển sang phát video | Thiếu tư liệu (mục 11) |
| 2026-12-22 | Dev | Nút liên hệ nổi (F2) tự ẩn trên mobile/tablet khi hero hoặc form đang hiển thị | RULES R6 |
| 2026-12-22 | Dev | Đổi `cement-deep` từ #6E6C67 (chỉ 4.23 trên cream, chưa đạt AA) sang **#66645F**. `cement` gốc chỉ dùng cho viền input và caption trên nền ink | RULES R6, đo tương phản |
| 2026-12-22 | Dev | Chốt định hướng style (mục 7): Editorial Grid + Minimalist Monochrome + Exaggerated Minimalism. Suit Lounge chuyển sang nền ink. Feedback trình bày kiểu trích dẫn tạp chí, nhãn "Nội dung mẫu" hiển thị rõ. Câu USP lịch kín đổi thành "SOGA khuyến khích các cặp đôi đặt lịch sớm" | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Favicon / icon tab dùng biểu tượng trong logo chính (`app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`) | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Rà soát chống "AI slop" toàn trang (mục 7): bỏ số thứ tự section, eyebrow lặp, chữ xoay dọc, drop cap, ngoặc kép lớn; tiêu đề gọi đúng tên; Dịch vụ chuyển từ 5 thẻ giống nhau sang danh mục dạng mục lục; nút viết thường; chuyển động thống nhất một kiểu | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Làm lại hero theo bố cục ảnh tham khảo: ảnh cầu thang SOGA làm nền toàn khung (lớp phủ ink để chữ đạt AA), slogan bên trái, 2 ảnh khung trắng (Lilac In Dreams, Concrete Silence) so le bên phải từ desktop. Chữ trên hero chuyển sang màu ngà | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Dịch vụ (section 3) đổi từ danh mục dạng mục lục sang **carousel ghim theo cuộn** theo bố cục ảnh tham khảo: ảnh lớn bên trái, dải ảnh nhỏ nằm ngang trượt từ phải sang trái khi cuộn, ảnh nhỏ ngoài cùng bên trái trượt và phóng lên thành ảnh lớn; tên, mô tả, nút "Nhận tư vấn" của dịch vụ đang chọn đổi theo ở góc dưới phải. Ảnh giữ tông màu gốc. Không dùng chữ xoay dọc và chữ viền rỗng như ảnh tham khảo (mục 7). `prefers-reduced-motion`: chuyển thẳng, không trượt/phóng. Nút liên hệ nổi (F2) tự ẩn trên mobile/tablet khi section này đang ghim, để không che mô tả (RULES R6) | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Thẻ BST (F3, section 2) dùng hiệu ứng "bìa hồ sơ nhựa mờ" (`components/ui/frosted-folder-lookbook.tsx`): bìa nghiêng nhẹ theo chuột, bấm mở thì kẹp được tháo ra, bìa xoay quanh gáy, 4 ảnh đầu của concept trượt ra bàn; bấm ảnh mở lightbox lookbook đúng ảnh đó. Điều chỉnh so với bản gốc để đúng mục 7 và RULES: màu theo token (nền thẻ lilac cho Lilac In Dreams, cream cho Concrete Silence; nhựa ngà mờ), bỏ vân grain, bỏ wordmark chrome, chữ bìa dùng serif mảnh, bìa đáp không nảy, ảnh dùng `next/image` từ `public/images`. `prefers-reduced-motion`: mở/đóng tức thì, không nghiêng | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Làm lại Suit Lounge (F4) theo bố cục ảnh tham khảo: cột trái là dải ảnh dọc tự cuộn chậm từ trên xuống (dừng khi hover/focus, có nút tạm dừng; `prefers-reduced-motion` thì đứng yên và cuộn tay được); bên phải là tiêu đề, đoạn dẫn, nút "Đặt lịch thử đồ cho chú rể" và hàng 3 thẻ ảnh lớn (Tuxedo · Vest · Phụ kiện & giày da) — thẻ được hover giãn rộng chiều ngang, hiện mô tả. Không lấy từ ảnh mẫu: chip avatar/tên người, số thứ tự "[03]", góc bo lớn (mục 7, RULES R1/R3). Mobile: dải ảnh chạy ngang, 3 thẻ vuốt ngang | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Làm lại Feedback (F6) theo bố cục ảnh tham khảo: tiêu đề trái, hàng card feedback **tự trôi chậm từ phải sang trái** (vòng lặp liền mạch, ~28px/s, một vòng > 40s), hover vào card thì dừng trôi và phóng nhẹ card đó (scale 1.03); có thanh tiến trình, 2 mũi tên và nút tạm dừng; vuốt/cuộn tay được, sau khi thao tác ~3.5s thì chạy tiếp; `prefers-reduced-motion` đứng yên. Nội dung thay bằng 11 đề xuất thật trên Facebook (mục 10), bỏ nhãn "Nội dung mẫu". Không lấy từ ảnh mẫu: ngoặc kép lớn, góc bo lớn, avatar ảnh (mục 7, RULES R3/R5) | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Câu dẫn hero "SOGA khuyến khích các cặp đôi đặt lịch sớm…" (USP lịch kín, mục 5) dùng hiệu ứng ShinyText (React Bits, port sang TypeScript tại `components/ui/ShinyText.tsx`, không thêm thư viện): một vệt sáng lướt qua chữ, chữ vẫn đứng yên. Điều chỉnh so với cấu hình gốc: màu theo token (`cement-light` → `ivory`, thay cho #b5b5b5/#ffffff), lướt chậm 4s mỗi lượt, nghỉ 3s giữa các lượt, dừng khi ra khỏi khung nhìn, đứng yên khi `prefers-reduced-motion`. Chỉ áp cho đúng câu này | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Slogan hero "Điểm chạm của sự tinh tế" dùng hiệu ứng **EchoText** (React Bits, port sang TypeScript tại `components/ui/EchoText.tsx`, không thêm thư viện), **giữ đúng cấu hình gốc**: 12 bản sao, lag 0.24, offset 36, hướng phải, fade 0.72, **blur 3px**, tint **#7DD3FC** (khai báo token `echo`), kiểu solid, mode both (hiện lúc tải + theo con trỏ), **bóng chữ đi theo con trỏ** trong bán kính 320px, **nổ bản sao khi bấm**, 900ms ease-out, cỡ `clamp(3rem, 9vw, 7rem)`, **nét 800**, CSS gốc có tracking −0.04em. Đây là ngoại lệ có chủ đích với mục 7 (không blur, tránh Kinetic Typography, serif 300-500, không tracking âm) và RULES R3/R4 (màu ngoài bảng, hiệu ứng theo chuột). Chữ vẫn chia 2 dòng ("Điểm chạm" / "của sự tinh tế"), mỗi dòng một EchoText vì CSS gốc không cho xuống dòng; mất kiểu nghiêng ở "tinh tế". `prefers-reduced-motion`: chỉ hiện chữ chính, không bóng | Yêu cầu của người phụ trách dự án (đã được báo các điểm trái quy tắc và chọn giữ cấu hình gốc) |
| 2026-12-22 | Dev | BST (section 2): 2 thẻ bìa hồ sơ đặt **thẳng hàng** thay vì so le. Reels (section 5): 3 reel cũng thẳng hàng | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Header: khi đang ở phạm vi hero thì **trong suốt**, hoà vào ảnh nền hero (logo bản sáng, menu chữ ngà, nút "Đặt lịch" nền ngà; hero kéo lên nằm dưới header, cao đủ 1 màn hình, thêm dải tối mờ phía trên ảnh để chữ menu đạt tương phản). Cuộn qua hết hero thì chuyển về kiểu hiện tại (nền ngà mờ kính, chữ ink, viền mảnh) bằng chuyển màu mờ dần ~0.7s, logo hai bản chuyển mờ qua lại. Mở menu mobile thì luôn dùng kiểu nền ngà | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | BST (section 2), desktop ≥1024px: thu nhỏ 2 thẻ bìa hồ sơ để **cả section cao đúng 1 màn hình** (100svh trừ header 80px, tối thiểu 40rem cho màn thấp); thẻ bỏ tỉ lệ 4:5 cố định, lấp phần chiều cao còn lại dưới tiêu đề, bìa và ảnh tự tính lại theo khung. Padding dọc desktop giảm từ 120px xuống 56px. Mobile/tablet giữ như cũ | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | BST (section 2): tiêu đề "The Indoor Sanctuary FW26/27" và đoạn dẫn xếp thành 2 dòng riêng, căn giữa theo chiều ngang | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Hero: 2 ảnh khung trắng bên phải (desktop) **trôi bồng bềnh như nổi trên mặt nước**: lên xuống nhẹ ~8px theo chu kỳ 6-7s, easing mềm, hai ảnh lệch nhịp nhau. Không xoay, không nảy (RULES R4). Bắt đầu sau khi ảnh hiện xong, đứng yên khi `prefers-reduced-motion` | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Header trên hero: chỉ trong suốt hẳn khi ở đầu trang. Đã cuộn nhưng còn trong phạm vi hero thì chuyển sang **kính tối mờ** (nền ink 55% + làm mờ phía sau, viền ngà rất nhạt), để chữ/ảnh hero trôi bên dưới không chìm lẫn vào logo và menu. Qua hết hero vẫn về nền ngà như cũ. Các trạng thái chuyển mờ dần ~0.7s | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | BST (section 2), desktop: đổi lại so với dòng trước — **mỗi thẻ** bìa hồ sơ cao đúng 1 màn hình dưới header (100svh − 80px, tối thiểu 36rem), tiêu đề nằm trên nên cả section cao hơn 1 màn hình. Padding dọc desktop 96px | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Card feedback (F6) làm lại theo ảnh mẫu, màu theo token: card **bo góc lớn (20px)** nền ngà trên nền cream; góc trên trái có dấu ngoặc kép nhỏ màu ink chồng lên dấu ngoặc kép lớn mờ (cement-light); góc trên phải là **vòng tròn avatar** chứa chữ cái đầu tên (không có ảnh thật); đoạn trích ở giữa; tên khách và "Facebook · tháng" nhỏ ở cuối card. Thanh tiến trình kiểu mẫu: đường kẻ mảnh, con trượt dày bo tròn, mũi tên hai đầu. Đây là ngoại lệ có chủ đích với mục 7 (ngoặc kép lớn) và RULES R3 (góc bo ≤ 4px), chỉ áp cho card feedback | Yêu cầu của người phụ trách dự án (đã được báo các điểm trái quy tắc) |
| 2026-12-22 | Dev | Hero, desktop: chiều cao giới hạn `min(100svh, 58rem)`. Màn thường (cao ≤ ~928px) vẫn đầy 1 màn hình; màn desktop lớn/cao thì hero không còn giữ nguyên 100% chiều cao mà co theo tỉ lệ chiều rộng như các section khác (rem phóng theo chiều rộng từ 1920px) | Yêu cầu của người phụ trách dự án |
| 2026-12-22 | Dev | Booking (F1, section 8), desktop: ảnh lớn bên trái thay bằng **ReflectiveCard** (React Bits, bản JS-CSS, port sang TypeScript tại `components/ui/ReflectiveCard.tsx`, CSS gốc trong `app/globals.css`), **giữ đúng cấu hình gốc** người phụ trách dán: thẻ kim loại WebGL 320×500px, chủ đề tối, bo 24px, đổ bóng đậm, mặt thẻ phản chiếu mờ đen trắng (metalness 1, roughness 0.3, blur 6, shine 1, glare 0.5, tint #FFFFFF), nghiêng 3D 12° theo con trỏ, chói sáng theo con trỏ, hiện dần lúc tải; chữ thẻ mẫu gốc: tên "Alexander Doe", "Senior Developer", "Verified", "Active" (chấm xanh lá), "ID number 8901 2345 6789", icon vân tay. Thêm thư viện `@hugeicons/react`, `@hugeicons/core-free-icons` (icon của thẻ). `videoSrc=/videos/reflection.mp4` **chưa có file** (`TODO(asset)`); trong lúc chờ, thẻ phản chiếu ảnh booking (prop `imageSrc` thêm vào bản port). Ảnh cô dâu chú rể không còn hiển thị như ảnh. Khối hotline "Cần tư vấn nhanh?" chuyển xuống dưới thẻ. Mobile giữ như cũ (cột này ẩn). Đây là ngoại lệ có chủ đích với mục 7 (ảnh lớn kiểu tạp chí, chuyển động nhẹ, thuật ngữ tiếng Anh) và RULES R1 (tên người mẫu không gắn `sample`, chữ không phải tiếng Việt), R3 (màu ngoài token, bo > 4px, đổ bóng đậm), R4 (xoay 3D theo chuột), R5 (chưa dùng `next/image` cho ảnh phản chiếu). `prefers-reduced-motion`: không nghiêng, không hiện dần. **Phải thay chữ thẻ mẫu trước khi lên chính thức** (RULES R9) | Yêu cầu của người phụ trách dự án (đã được báo các điểm trái quy tắc và chọn giữ cấu hình gốc) |
| 2026-12-23 | Dev | Dịch vụ (section 3), mobile/tablet (<1024px): ảnh lớn và dải ảnh nhỏ được **căn giữa theo chiều ngang** thay vì dồn trái. Ô ảnh nhỏ cuối (ảnh đang hiện dần) không chiếm chỗ trong dải để 3 ảnh nhỏ thẳng giữa với ảnh lớn. Desktop giữ như cũ | Yêu cầu của người phụ trách dự án |
| 2026-12-23 | Dev | Dịch vụ (section 3), mobile và tablet (<1024px): tiêu đề "Dịch vụ tại SOGA", tên và mô tả dịch vụ đang chọn **căn giữa theo chiều ngang**. Desktop giữ như cũ | Yêu cầu của người phụ trách dự án |
| 2026-12-23 | Dev | Form đặt lịch (F1, mục 8.1): thêm ô **đồng ý để SOGA liên hệ xác nhận lịch** (checkbox bắt buộc, kiểm tra cả client và server). Câu mẫu người phụ trách gửi ghi tên "Áo dài Mây", đã đổi thành "SOGA" cho đúng thương hiệu (RULES R1) | Yêu cầu của người phụ trách dự án |
