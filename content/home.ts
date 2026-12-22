import type { Concept, Need } from '@/lib/booking'

export type Photo = { src: string; alt: string; position?: string }

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */
export const hero = {
  eyebrow: 'Studio ảnh cưới tại Đà Nẵng',
  lead: 'SOGA khuyến khích các cặp đôi đặt lịch sớm, để giữ trọn ngày đẹp của hai bạn.',
  image: {
    src: '/images/hero/hero-concrete-silence.jpg',
    alt: 'Cô dâu váy satin trắng ngà và chú rể vest nâu ngồi trên sofa da đen, tường xi măng có nắng xiên — concept Concrete Silence',
    position: '50% 46%',
  } satisfies Photo,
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
export const suitLounge = {
  eyebrow: 'Khu riêng cho chú rể',
  title: 'Tuxedo & Suit Lounge',
  body: 'Một không gian riêng để chú rể thử vest, tuxedo và phụ kiện, chọn trọn bộ cùng giày da cho ngày cưới.',
  main: {
    src: '/images/suit/suit-lounge-chu-re.jpg',
    alt: 'Chú rể tuxedo trắng nơ đen đứng cạnh cô dâu váy ren',
    position: '60% 30%',
  } satisfies Photo,
  detail: {
    src: '/images/suit/tuxedo-trang.jpg',
    alt: 'Áo tuxedo trắng ve sam trên ma-nơ-canh tại Suit Lounge',
    position: '50% 30%',
  } satisfies Photo,
  categories: [
    { name: 'Vest', image: { src: '/images/suit/vest.jpg', alt: 'Bộ vest nâu ba mảnh trên ma-nơ-canh', position: '50% 35%' } },
    { name: 'Tuxedo', image: { src: '/images/suit/tuxedo.jpg', alt: 'Tuxedo nhung đen ve satin trên ma-nơ-canh', position: '50% 35%' } },
    { name: 'Phụ kiện', image: { src: '/images/suit/phu-kien.jpg', alt: 'Gile đen, sơ mi trắng và cà vạt sọc', position: '50% 40%' } },
    { name: 'Giày da', image: { src: '/images/suit/giay-da.jpg', alt: 'Chú rể mang giày da loafer ngồi trên sofa', position: '40% 88%' } },
  ] satisfies { name: string; image: Photo }[],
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
  quote: string
  role: string
  context: string
  /** true = nội dung minh hoạ cho demo, PHẢI thay bằng feedback thật trước khi chạy chính thức (RULES R1). */
  sample: boolean
}

export const testimonials: Testimonial[] = [
  {
    quote: 'Không gian tối giản, ekip nhẹ nhàng, ảnh ra đúng chất tạp chí mà hai đứa mong.',
    role: 'Cô dâu',
    context: 'Concrete Silence',
    sample: true,
  },
  {
    quote: 'Chồng mình mê khu Suit Lounge, chọn được bộ tuxedo vừa vặn mà không hề vội.',
    role: 'Cô dâu',
    context: 'Tuxedo & Suit Lounge',
    sample: true,
  },
  {
    quote: 'Tông tím nhạt rất dịu, ảnh nhìn mãi không chán. Cảm ơn SOGA thật nhiều.',
    role: 'Chú rể',
    context: 'Lilac In Dreams',
    sample: true,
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
