export const PROJECTS = [
  {
    id: 'movie-web',
    title: 'Movie Web',
    description:
      'TMDB API-тай холбогдсон responsive кино мэдээллийн вэб апп. Advanced search, genre filter, дэлгэрэнгүй мэдээлэл.',
    longDescription:
      'Хэрэглэгч кино, цуврал хайх, genre filter, төрлөөр шүүх, дэлгэрэнгүй мэдээлэл (cast, trailer, rating) үзэх боломжтой. TMDB REST API-тай холбогдож, серверийн зохицуулалт хийх.',
    year: '2025',
    role: 'Solo developer',
    tags: ['Next.js 15', 'TypeScript', 'React 19', 'Tailwind'],
    link: 'https://github.com/evymii/movie-web',
  },
  {
    id: 'ard-arena',
    title: 'ARD Arena',
    description:
      'Блокчейн дээр суурилсан тоглоомын платформ. NFT шагнал, крипто хөрөнгө оруулалт, real-time multiplayer.',
    longDescription:
      'Web3 тоглоомын платформ — Wagmi/RainbowKit ашиглан wallet холбох, NFT минт, real-time multiplayer (Supabase realtime), token reward систем.',
    year: '2025',
    role: 'Frontend lead (3-н багт)',
    tags: ['Next.js', 'Supabase', 'Wagmi', 'Web3'],
    link: 'https://github.com/evymii/ard-arena',
  },
  {
    id: 'weather-web',
    title: 'Weather Web',
    description:
      'Дэлхийн аль ч хотын цаг агаарын мэдээллийг бодит цагт харуулах веб апп. 2 секундын дотор ачаалагддаг.',
    longDescription:
      'OpenWeatherMap API-тай холбогдсон, дэлхийн аль ч хотын одоогийн болон 7 хоногийн цаг агаарын мэдээллийг харуулна. Кэшлэлт, geolocation, dark mode дэмжинэ.',
    year: '2024',
    role: 'Solo developer',
    tags: ['Next.js', 'MongoDB', 'shadcn/ui', 'TypeScript'],
    link: 'https://github.com/evymii/weather-web',
  },
  {
    id: 'az-souvenir',
    title: 'Az souvenir ecommerce ',
    description:
      'Бичиг хэрэг, бэлэг дурсгал, гар утасны дагалдах хэрэгсэл болон өдөр тутмын хэрэгцээт бараа бүтээгдэхүүн борлуулах ecommerce сайт. Каталог, сагс, захиалга удирдах админ.',
    longDescription:
      'Бичиг хэрэг, бэлэг дурсгал, гар утасны дагалдах хэрэгсэл болон өдөр тутмын хэрэгцээт бараа бүтээгдэхүүн борлуулах ecommerce сайт. Каталог, сагс, захиалга удирдах админ.',
    year: '2026',
    role: 'Solo developer',
    tags: ['Next.js', 'MongoDB', 'shadcn/ui', 'TypeScript'],
    link: 'https://github.com/evymii/ecomme',
  },
  {
    id: 'lil-notion',
    title: 'Notion but only for university subjects',
    description:
      'Notion шиг боловч зөвхөн их сургуулийн хичээлүүдэд зориулсан веб апп. Хичээлийн тэмдэглэл, даалгавар, материал хадгалах, хуваалцах боломжтой.',
    longDescription:
      'Notion шиг боловч зөвхөн их сургуулийн хичээлүүдэд зориулсан веб апп. Хичээлийн тэмдэглэл, даалгавар, материал хадгалах, хуваалцах боломжтой.',
    year: '2026',
    role: 'Solo developer',
    tags: ['Next.js', 'MongoDB', 'shadcn/ui', 'TypeScript'],
    link: 'https://github.com/evymii/lil-notion',
  },
  {
    id: 'Food Delivery Application',
    title: 'Food Delivery Application',
    description: 'хоол захиалах веб апп.',
    longDescription:
      'хоол захиалах веб апп. Next.js, MongoDB, shadcn/ui, TypeScript ашиглан бүтээсэн. Хэрэглэгчид хоолны цэс үзэх, захиалга өгөх, захиалгын статус шалгах боломжтой. Админ талд захиалга удирдах, цэс шинэчлэх функцүүд бий.',
    year: '202:',
    role: 'Solo developer',
    tags: ['Next.js', 'MongoDB', 'shadcn/ui', 'TypeScript'],
    link: 'https://github.com/evymii/food-delivery',
  },
]

export const findProject = (id) => PROJECTS.find((p) => p.id === id)
