import type { Concept, Need } from '@/lib/booking'

export type Photo = { src: string; alt: string; position?: string }

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */
export const hero = {
  eyebrow: 'Studio ảnh cưới tại Đà Nẵng',
  lead: 'SOGA khuyến khích các cặp đôi đặt lịch sớm, để giữ trọn ngày đẹp của hai bạn.',
  /** Ảnh nền toàn khung: cặp đôi nằm giữa ảnh nên giữ tâm 50% để mobile vẫn thấy rõ. */
  background: {
    src: '/images/hero/hero-cau-thang.jpg',
    alt: 'Nhìn từ trên xuống cầu thang cổ hai nhánh, chú rể vest trắng nắm tay cô dâu voan ren dài bước lên bậc',
    position: '50% 50%',
    /** Từ 1024px: dời ảnh sang phải để cặp đôi nằm ở cột giữa, giữa chữ và 2 ảnh khung. */
    positionLg: '44% 50%',
  } satisfies Photo & { positionLg: string },
  /** Hai ảnh khung trắng bên phải (desktop), mỗi ảnh một concept của BST. */
  frames: [
    {
      concept: 'Lilac In Dreams',
      photo: {
        src: '/images/lilac/lilac-03.jpg',
        alt: 'Chú rể vest đen nắm tay cô dâu cầm bó hoa tím, concept Lilac In Dreams',
        position: '50% 30%',
      },
    },
    {
      concept: 'Concrete Silence',
      photo: {
        src: '/images/concrete/concrete-04.jpg',
        alt: 'Chú rể vest nâu và cô dâu váy satin cười rạng rỡ trước tường xi măng, concept Concrete Silence',
        position: '50% 30%',
      },
    },
  ] satisfies { concept: Concept; photo: Photo }[],
}

/* ------------------------------------------------------------------ */
/* Bộ sưu tập (F3)                                                     */
/* ------------------------------------------------------------------ */
export type Collection = {
  slug: 'lilac-in-dreams' | 'concrete-silence'
  concept: Concept
  name: string
  description: string
  /** Mood riêng của concept (REQUIREMENTS mục 7): lilac chỉ dành cho Lilac In Dreams. */
  accent: 'lilac' | 'cream'
  /** Từ khoá mood, lấy từ chính ảnh của concept. */
  mood: string[]
  cover: Photo
  gallery: Photo[]
}

export const collections: Collection[] = [
  {
    slug: 'lilac-in-dreams',
    concept: 'Lilac In Dreams',
    name: 'Lilac In Dreams',
    description: 'Sắc tím phi yến dịu dàng trên nền trắng tinh khôi, mộng mơ mà vẫn tiết chế.',
    accent: 'lilac',
    mood: ['phi yến tím', 'voan trắng', 'ánh sáng dịu'],
    cover: {
      src: '/images/lilac/lilac-01.jpg',
      alt: 'Cặp đôi Lilac In Dreams: chú rể vest đen, cô dâu ôm bó hoa tím nhạt trên sofa trắng',
      position: '50% 40%',
    },
    gallery: [
      { src: '/images/lilac/lilac-01.jpg', alt: 'Cô dâu tựa cằm mỉm cười cạnh chú rể, bó hoa tím nhạt' },
      { src: '/images/lilac/lilac-02.jpg', alt: 'Cặp đôi ngồi giữa phông trắng, hoa phi yến và cẩm tú cầu tím' },
      { src: '/images/lilac/lilac-03.jpg', alt: 'Cô dâu và chú rể đứng cạnh nhau, cô dâu cầm hoa tím' },
      { src: '/images/lilac/lilac-04.jpg', alt: 'Chân dung cô dâu nằm trên nền trắng cùng bó hoa tím' },
      { src: '/images/lilac/lilac-05.jpg', alt: 'Chú rể ôm vai cô dâu, cả hai cười rạng rỡ' },
      { src: '/images/lilac/lilac-06.jpg', alt: 'Cặp đôi ngồi sát nhau, cô dâu nghiêng đầu mỉm cười' },
      { src: '/images/lilac/lilac-07.jpg', alt: 'Cặp đôi bên khung cửa sổ lớn, váy cưới trải dài' },
      { src: '/images/lilac/lilac-08.jpg', alt: 'Cô dâu và chú rể ngồi trên sofa trắng giữa hoa tím' },
    ],
  },
  {
    slug: 'concrete-silence',
    concept: 'Concrete Silence',
    name: 'Concrete Silence',
    description: 'Tường xi măng, nắng xiên qua khung cửa, một vẻ đẹp lặng im và sâu lắng.',
    accent: 'cream',
    mood: ['tường xi măng', 'nắng xiên', 'sofa da đen'],
    cover: {
      src: '/images/concrete/concrete-01.jpg',
      alt: 'Cặp đôi Concrete Silence ngồi trên sofa da đen trước tường xi măng có bóng khung cửa',
      position: '50% 55%',
    },
    gallery: [
      { src: '/images/concrete/concrete-01.jpg', alt: 'Cặp đôi ngồi trên sofa da đen, bóng nắng khung cửa trên tường xi măng' },
      { src: '/images/concrete/concrete-02.jpg', alt: 'Cô dâu váy satin và chú rể vest nâu nhìn nhau mỉm cười' },
      { src: '/images/concrete/concrete-03.jpg', alt: 'Cô dâu cầm hoa lan trắng, váy satin xếp nếp' },
      { src: '/images/concrete/concrete-04.jpg', alt: 'Chú rể vest nâu và cô dâu cười rạng rỡ trước tường xi măng' },
      { src: '/images/concrete/concrete-05.jpg', alt: 'Chú rể nâng tấm voan, cô dâu nép vào vai' },
      { src: '/images/concrete/concrete-06.jpg', alt: 'Cặp đôi ôm nhau cạnh cửa sổ, váy cưới trải dài trên sàn' },
      { src: '/images/concrete/concrete-07.jpg', alt: 'Cô dâu ngồi một mình trên sofa da đen, váy satin xoè rộng' },
      { src: '/images/concrete/concrete-08.jpg', alt: 'Cặp đôi nắm tay trò chuyện trên sofa' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Dịch vụ (REQUIREMENTS mục 6)                                        */
/* ------------------------------------------------------------------ */
export type Service = {
  name: string
  description: string
  need: Need
  image: Photo
}

export const services: Service[] = [
  {
    name: 'Chụp ảnh cưới studio',
    description: 'Chụp theo concept mùa, bối cảnh và ánh sáng chăm chút từng khung hình.',
    need: 'Chụp ảnh cưới',
    image: { src: '/images/services/studio-minimal.jpg', alt: 'Cặp đôi tựa sofa trắng trong studio tông kem tối giản', position: '45% 50%' },
  },
  {
    name: 'Cho thuê váy cưới',
    description: 'Váy cưới satin và ren tinh giản, thử trực tiếp tại showroom Núi Thành.',
    need: 'Thử váy cưới',
    image: { src: '/images/services/vay-cuoi-satin.jpg', alt: 'Cô dâu trong váy cưới satin trắng ngà cầm hoa lan', position: '50% 40%' },
  },
  {
    name: 'Tuxedo & Suit Lounge',
    description: 'Khu riêng cho chú rể: vest, tuxedo, phụ kiện và giày da đồng bộ.',
    need: 'Tuxedo & Suit',
    image: { src: '/images/services/tuxedo-trang.jpg', alt: 'Chú rể tuxedo trắng ve đen bên cô dâu váy ren', position: '60% 35%' },
  },
  {
    name: 'Makeup & làm tóc cô dâu',
    description: 'Makeup trong trẻo, tóc mềm mại, tôn vẻ đẹp tự nhiên của bạn.',
    need: 'Makeup & tóc',
    image: { src: '/images/services/makeup-co-dau.jpg', alt: 'Chân dung cô dâu với lớp makeup trong trẻo và tóc xoăn mềm', position: '50% 30%' },
  },
  {
    name: 'Dịch vụ ngày cưới',
    description: 'Makeup và váy cưới cho lễ, tiệc cưới, chỉn chu suốt ngày trọng đại.',
    need: 'Dịch vụ ngày cưới',
    image: { src: '/images/services/ngay-cuoi-ren.jpg', alt: 'Cô dâu váy ren cổ cao bên chú rể tuxedo trắng', position: '50% 30%' },
  },
]

/* ------------------------------------------------------------------ */
/* Tuxedo & Suit Lounge (F4)                                           */
/* ------------------------------------------------------------------ */
export type SuitFeature = { name: string; description: string; image: Photo }

export const suitLounge = {
  eyebrow: 'Khu riêng cho chú rể',
  title: 'Tuxedo & Suit Lounge',
  body: 'Một không gian riêng để chú rể thử vest, tuxedo và phụ kiện, chọn trọn bộ cùng giày da cho ngày cưới.',
  /** Hàng 3 thẻ ảnh lớn: các nhóm Vest · Tuxedo · Phụ kiện · Giày da theo phiếu (REQUIREMENTS mục 6). Mô tả lấy từ chính ảnh. */
  features: [
    {
      name: 'Tuxedo',
      description: 'Tuxedo ve satin, từ nhung đen đến trắng ngà, cho lễ và tiệc cưới.',
      image: { src: '/images/suit/tuxedo.jpg', alt: 'Tuxedo nhung đen ve satin, nơ đen trên ma-nơ-canh', position: '50% 35%' },
    },
    {
      name: 'Vest',
      description: 'Vest hai và ba mảnh, tông nâu, kem đến xám kẻ sọc.',
      image: { src: '/images/suit/vest.jpg', alt: 'Bộ vest nâu ba mảnh trên ma-nơ-canh', position: '50% 35%' },
    },
    {
      name: 'Phụ kiện & giày da',
      description: 'Sơ mi, gile, cà vạt, nơ và giày da để hoàn thiện trọn bộ.',
      image: { src: '/images/suit/phu-kien.jpg', alt: 'Gile đen, sơ mi trắng và cà vạt sọc', position: '50% 40%' },
    },
  ] satisfies SuitFeature[],
  /** Dải ảnh dọc tự cuộn bên trái. */
  strip: [
    { src: '/images/suit/chu-re-tuxedo.jpg', alt: 'Chú rể tuxedo trắng nơ đen nâng ly bên bàn tiệc', position: '50% 25%' },
    { src: '/images/reels/reel-suit-1.jpg', alt: 'Tuxedo trắng ve sam viền đen trên ma-nơ-canh', position: '50% 35%' },
    { src: '/images/suit/giay-da.jpg', alt: 'Chú rể vest nâu, giày da loafer ngồi trên sofa da đen', position: '45% 50%' },
    { src: '/images/reels/reel-suit-2.jpg', alt: 'Bộ vest màu kem cà vạt xám trên ma-nơ-canh', position: '50% 35%' },
    { src: '/images/suit/suit-lounge-chu-re.jpg', alt: 'Chú rể tuxedo trắng nơ đen đứng cạnh cô dâu váy ren', position: '60% 30%' },
    { src: '/images/suit/tuxedo-den.jpg', alt: 'Tuxedo đen hai hàng khuy ve satin trên ma-nơ-canh', position: '50% 35%' },
    { src: '/images/reels/reel-suit-3.jpg', alt: 'Vest xám kẻ sọc, cà vạt đỏ đô và khăn cài túi', position: '50% 35%' },
    { src: '/images/suit/tuxedo-trang.jpg', alt: 'Áo tuxedo trắng ve sam trên ma-nơ-canh tại Suit Lounge', position: '50% 30%' },
  ] satisfies Photo[],
}

/* ------------------------------------------------------------------ */
/* Video ngắn (F5)                                                     */
/* ------------------------------------------------------------------ */
export type Reel = {
  title: string
  caption: string
  /** Khi có video thật (mp4 dọc 9:16) thì điền vào đây — player sẽ phát video thay cho trình chiếu ảnh. */
  videoSrc?: string
  poster: Photo
  frames: Photo[]
}

// TODO(asset): chưa có video thật từ khách (REQUIREMENTS mục 11). Tạm trình chiếu ảnh dạng reel.
export const reels: Reel[] = [
  {
    title: 'Concrete Silence',
    caption: 'Nắng xiên, xi măng và satin',
    poster: { src: '/images/reels/reel-concrete-1.jpg', alt: 'Ảnh bìa reel Concrete Silence' },
    frames: [
      { src: '/images/reels/reel-concrete-1.jpg', alt: '' },
      { src: '/images/reels/reel-concrete-2.jpg', alt: '' },
      { src: '/images/reels/reel-concrete-3.jpg', alt: '' },
      { src: '/images/reels/reel-concrete-4.jpg', alt: '' },
    ],
  },
  {
    title: 'Lilac In Dreams',
    caption: 'Hoa tím và những tiếng cười',
    poster: { src: '/images/reels/reel-lilac-1.jpg', alt: 'Ảnh bìa reel Lilac In Dreams' },
    frames: [
      { src: '/images/reels/reel-lilac-1.jpg', alt: '' },
      { src: '/images/reels/reel-lilac-2.jpg', alt: '' },
      { src: '/images/reels/reel-lilac-3.jpg', alt: '' },
      { src: '/images/reels/reel-lilac-4.jpg', alt: '' },
    ],
  },
  {
    title: 'Tuxedo & Suit Lounge',
    caption: 'Một vòng quanh khu chú rể',
    poster: { src: '/images/suit/chu-re-tuxedo.jpg', alt: 'Ảnh bìa reel Tuxedo & Suit Lounge: chú rể tuxedo trắng nơ đen', position: '50% 30%' },
    frames: [
      { src: '/images/suit/chu-re-tuxedo.jpg', alt: '', position: '50% 30%' },
      { src: '/images/reels/reel-suit-1.jpg', alt: '', position: '0% 50%' },
      { src: '/images/reels/reel-suit-2.jpg', alt: '', position: '100% 50%' },
      { src: '/images/suit/tuxedo-den.jpg', alt: '', position: '100% 50%' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Feedback dâu rể (F6)                                                */
/* ------------------------------------------------------------------ */
export type Testimonial = {
  /** Tên hiển thị như trên Facebook. Không dùng ảnh đại diện (RULES R5: không lấy ảnh từ Facebook). */
  name: string
  /** Ngày đăng, dạng YYYY-MM-DD. */
  date: string
  /** Trích đoạn giữ nguyên lời khách; phần lược bỏ thay bằng "…", đã bỏ emoji (RULES R1). */
  quote: string
  source: 'facebook'
  /** true = nội dung minh hoạ cho demo, PHẢI thay bằng feedback thật trước khi chạy chính thức (RULES R1). */
  sample: boolean
}

/**
 * Đề xuất thật trên trang Facebook của SOGA (REQUIREMENTS mục 10), mới nhất trước.
 * TODO(content): sale xác nhận khách đồng ý cho trích lên website.
 */
export const testimonials: Testimonial[] = [
  {
    name: 'Yến Nguyễn',
    date: '2026-10-24',
    quote: 'Tui thích team này lắm nha, tui làm combo trọn gói bên này đấy… nhiệt tình 1000 điểm.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Lê Thái Kim Xuân',
    date: '2026-06-15',
    quote:
      'Vợ chồng anh chị cảm ơn cả team Soga rất nhiều vì đã đồng hành cùng anh chị từ lúc chụp prewedding đến tận ngày cưới. Cảm ơn mọi người đã luôn nhiệt tình hỗ trợ, chuẩn bị chu đáo và giúp vợ chồng anh chị có những bộ ảnh đẹp cùng diện mạo thật ưng ý.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Gia Mẫn',
    date: '2026-05-30',
    quote:
      'Từ váy cưới lộng lẫy, makeup xinh đẹp đúng mong muốn đến sự chăm sóc tận tâm của cả ekip đều khiến mình vô cùng hài lòng. Thành phẩm nhận được đẹp hơn cả mong đợi, lưu giữ trọn vẹn những khoảnh khắc đáng nhớ nhất. Rất đáng để các cặp đôi gửi gắm ngày trọng đại của mình.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Thanh Vân',
    date: '2026-05-22',
    quote:
      'Em cảm ơn ekip đã hỗ trợ vợ chồng mình rất chu đáo, nhiệt tình trong suốt trong thời gian qua ạ. Thật sự rất hài lòng và biết ơn sự tận tâm của tiệm. Chúc tiệm SOGA ngày càng đông khách và luôn giữ được sự chuyên nghiệp, dễ thương như vậy ạ.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Nhi Ý Phan',
    date: '2026-05-06',
    quote:
      'Tui ghiền mà tui làm trọn góiiii từ chụp pre, đám hỏi tới ngày cưới lun mèeee… Dàn ê kíp hùng hậu cực đỉnh lun mấy má, takecare cô dâu cực đỉnh lun trùiii.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Nguyễn Kiều Trinh',
    date: '2026-04-25',
    quote:
      'Từ những buổi chụp đầu tiên đến ngày cưới chính thức, điều tụi mình cảm nhận rõ nhất chính là sự dễ thương và tận tâm trong từng chi tiết. Ekip không chỉ chụp ảnh, mà còn giúp tụi mình thoải mái, tự nhiên để mọi khoảnh khắc đều trở nên rất “đời” và rất thật… Cảm ơn vì đã ghi lại hành trình này theo một cách thật tinh tế và đầy cảm xúc.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Minh Phương',
    date: '2026-03-27',
    quote:
      'Sau nhiều ngày tham khảo thì mình ưng vibe và màu ảnh bên Soga Wedding… Ban đầu hơi lo lắng vì sợ lên hình xấu và sợ makeup k hợp gu nhưng bất ngờ là chị makeup cho mình rất có gu và make rất xinh. Trong lúc chụp thì ekip cx rất nhiệt tình chỉnh dáng và tạo bầu không khí thoải mái cho vợ chồng mình tự nhiên hơn.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Thu Trieu Nguyen',
    date: '2026-01-27',
    quote:
      'Mình rất hài lòng với dịch vụ ở đây. Nhân viên tư vấn kĩ giúp vợ chồng mình chọn được bộ váy phù hợp nhất. Váy sạch, đẹp, nhiều mẫu mới. Khi chụp hình ekip hướng dẫn tạo dáng tận tình, không khí vui vẻ ko bị gượng. Sẽ giới thiệu thêm cho bạn bè.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Julia Le',
    date: '2026-01-27',
    quote:
      'Cực kì recommend SOGA cho dâu rể nào chuẩn bị đám cưới nha. Mẫu váy, vest ở đây thì bạt ngàn, tui thử chắc hai chục cái đầm luôn á, tại cái nào cũng xinh nên không biết chọn cái nào haha… À make up ở đây xinh xẻo, make xong ưng dã man, cưới xong không muốn tẩy trang luôn là biết rồi đó.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Uyên Phan',
    date: '2026-01-24',
    quote:
      'Không chỉ là chụp một bộ ảnh mà team còn giúp mình lưu lại nhiều cảm xúc tuyệt vời… Dù chụp trong thời tiết nắng nóng nhưng team vẫn luôn giữ 100% năng lượng và đặc biệt hơn nữa là có chị Trinh tư vấn rất rất tận tình và chi tiết, luôn tạo điều kiện tốt nhất cho vợ chồng mình.',
    source: 'facebook',
    sample: false,
  },
  {
    name: 'Trần Thị Ngọc Bích',
    date: '2025-12-27',
    quote:
      'Trải nghiệm chụp hình Pre tại Soga vô cùng vui và cảm giác không bị ngượng vì ekip rất nhiệt tình và có tâm. Nếu được chọn lại mình vẫn chọn Soga Wedding nè.',
    source: 'facebook',
    sample: false,
  },
]

/* ------------------------------------------------------------------ */
/* Showroom (F7) & Đặt lịch (F1)                                        */
/* ------------------------------------------------------------------ */
export const showroom = {
  image: {
    src: '/images/showroom/showroom-142-nui-thanh.jpg',
    alt: 'Phối cảnh mặt tiền showroom SOGA Wedding tại 142 Núi Thành, Đà Nẵng',
    position: '50% 45%',
  } satisfies Photo,
}

export const booking = {
  image: {
    src: '/images/booking/booking-concrete.jpg',
    alt: 'Cô dâu và chú rể ôm nhau bên cửa sổ, váy satin trải dài trên sàn xi măng',
    position: '55% 50%',
  } satisfies Photo,
}

export const navItems = [
  { label: 'Bộ sưu tập', href: '#bo-suu-tap' },
  { label: 'Dịch vụ', href: '#dich-vu' },
  { label: 'Suit Lounge', href: '#suit-lounge' },
  { label: 'Video', href: '#video' },
  { label: 'Cảm nhận', href: '#cam-nhan' },
  { label: 'Liên hệ', href: '#showroom' },
] as const
