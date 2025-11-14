import type { ProjectData, AdygyesPlace, ObbrazzDemoItem, TeamRole } from "@shared/schema";

export const projectsData: ProjectData[] = [
  {
    id: "obrazz",
    name: "Obrazz",
    tagline: "Создавай образы, используй AI и делись с сообществом",
    description: "Образz — визуальный персональный гардероб: добавляйте вещи, создавайте коллажи вручную и с помощью AI, делитесь образами с сообществом. В MVP: управление гардеробом, ручной конструктор и базовая AI-подборка.",
    features: [
      {
        id: "wardrobe",
        title: "Управление гардеробом",
        description: "Добавляй вещи, авто-удаление фона, фильтры и метаданные",
        icon: "Shirt"
      },
      {
        id: "manual",
        title: "Создание образов вручную",
        description: "Карусели категорий, drag & drop, рандомизация",
        icon: "Palette"
      },
      {
        id: "ai",
        title: "AI-подборка",
        description: "Выбор стиля/сезона → AI генерирует коллаж",
        icon: "Sparkles"
      },
      {
        id: "subscription",
        title: "Подписка и монетизация",
        description: "Ограниченный бесплатный режим и платные плюшки",
        icon: "CreditCard"
      }
    ],
    techStack: ["React Native", "Expo", "Supabase", "Node.js", "TypeScript"],
    screenshots: [
      "/images/obrazz/wardrobe-screen.png",
      "/images/obrazz/outfit-creation.png",
      "/images/obrazz/ai-result.png"
    ],
    telegramLink: "https://t.me/obrazz_project"
  },
  {
    id: "adygyes",
    name: "Adygyes",
    tagline: "Карта, маршруты и избранные места — всё для путешествий по республике",
    description: "Adygyes — интерактивный гид по Республике Адыгея: карта достопримечательностей, маршруты, офлайн-карты и карточки мест с фото и рейтингами.",
    features: [
      {
        id: "map",
        title: "Интерактивная карта",
        description: "Кластеризация маркеров, кликабельные метки",
        icon: "Map"
      },
      {
        id: "places",
        title: "Карточки мест",
        description: "Фото, описание, рейтинг, маршруты",
        icon: "MapPin"
      },
      {
        id: "offline",
        title: "Офлайн-режим",
        description: "Кэширование карт и избранных мест",
        icon: "CloudOff"
      },
      {
        id: "routes",
        title: "Построение маршрутов",
        description: "Навигация между достопримечательностями",
        icon: "Route"
      }
    ],
    techStack: ["Yandex Maps API", "React", "JSON Data", "PWA", "TypeScript"],
    screenshots: [
      "/images/adygyes/map-overview.png",
      "/images/adygyes/favorites-screen.png"
    ],
    telegramLink: "https://t.me/adygyes_project"
  }
];

export const adygyesPlaces: AdygyesPlace[] = [
  {
    id: "1",
    name: "Плато Лаго-Наки",
    description: "Высокогорное плато с живописными пейзажами и альпийскими лугами",
    image: "/images/adygyes/place-1.jpg",
    rating: 4.8,
    lat: 44.0,
    lng: 40.0,
    category: "nature"
  },
  {
    id: "2",
    name: "Водопады Руфабго",
    description: "Каскад из нескольких водопадов в ущелье реки Руфабго",
    image: "/images/adygyes/place-2.jpg",
    rating: 4.7,
    lat: 44.1,
    lng: 40.1,
    category: "nature"
  },
  {
    id: "3",
    name: "Свято-Михайловский монастырь",
    description: "Древний монастырь на живописном горном склоне",
    image: "/images/adygyes/place-3.jpg",
    rating: 4.6,
    lat: 44.2,
    lng: 40.2,
    category: "culture"
  },
  {
    id: "4",
    name: "Хаджохская теснина",
    description: "Узкое ущелье с бурной горной рекой",
    image: "/images/adygyes/place-4.jpg",
    rating: 4.9,
    lat: 44.3,
    lng: 40.3,
    category: "adventure"
  }
];

export const obrazzDemoItems: ObbrazzDemoItem[] = [
  { id: "shirt-1", category: "tops", image: "/images/obrazz/demo-items/shirt-1.png", name: "Белая футболка" },
  { id: "shirt-2", category: "tops", image: "/images/obrazz/demo-items/shirt-2.png", name: "Синяя рубашка" },
  { id: "shirt-3", category: "tops", image: "/images/obrazz/demo-items/shirt-3.png", name: "Серый свитер" },
  { id: "pants-1", category: "bottoms", image: "/images/obrazz/demo-items/pants-1.png", name: "Синие джинсы" },
  { id: "pants-2", category: "bottoms", image: "/images/obrazz/demo-items/pants-2.png", name: "Черные брюки" },
  { id: "pants-3", category: "bottoms", image: "/images/obrazz/demo-items/pants-3.png", name: "Хаки шорты" },
  { id: "shoes-1", category: "shoes", image: "/images/obrazz/demo-items/shoes-1.png", name: "Белые кроссовки" },
  { id: "shoes-2", category: "shoes", image: "/images/obrazz/demo-items/shoes-2.png", name: "Коричневые ботинки" },
  { id: "accessory-1", category: "accessories", image: "/images/obrazz/demo-items/accessory-1.png", name: "Кепка" },
  { id: "accessory-2", category: "accessories", image: "/images/obrazz/demo-items/accessory-2.png", name: "Сумка" },
  { id: "accessory-3", category: "accessories", image: "/images/obrazz/demo-items/accessory-3.png", name: "Очки" },
  { id: "accessory-4", category: "accessories", image: "/images/obrazz/demo-items/accessory-4.png", name: "Шарф" }
];

export const teamRoles: TeamRole[] = [
  {
    id: "designer",
    title: "Дизайнер",
    description: "Помогаешь в UI/UX, иллюстрациях, промо-креативах",
    icon: "Palette"
  },
  {
    id: "frontend",
    title: "Frontend разработчик",
    description: "Пишешь интерфейсы, компоненты, интеграции",
    icon: "Code"
  },
  {
    id: "backend",
    title: "Backend разработчик",
    description: "Создаёшь API, базы данных, серверную логику",
    icon: "Server"
  },
  {
    id: "mobile",
    title: "Mobile разработчик",
    description: "Разрабатываешь мобильные приложения на React Native",
    icon: "Smartphone"
  },
  {
    id: "qa",
    title: "Тестировщик",
    description: "Проверяешь сборки, пишешь тест-кейсы",
    icon: "Bug"
  },
  {
    id: "pm",
    title: "Product Manager",
    description: "Помогаешь планировать MVP-фичи и релизы",
    icon: "Briefcase"
  }
];

export const universityBenefits = [
  {
    id: "partners",
    title: "Партнёры",
    description: "Практика с компаниями — доступ к менторам и задачам от индустрии",
    icon: "Handshake"
  },
  {
    id: "competitions",
    title: "Соревнования",
    description: "Хакатоны, кейс-чемпионаты и гранты",
    icon: "Trophy"
  },
  {
    id: "community",
    title: "Сообщество",
    description: "Клубы, регулярные митапы, площадки для презентаций",
    icon: "Users"
  },
  {
    id: "support",
    title: "Поддержка инициатив",
    description: "Помощь с регистрациями, коворкинги, возможность публиковать проекты от лица вуза",
    icon: "Rocket"
  }
];

export const partners = [
  { id: "1", name: "Партнёр 1", logo: "/images/partners/logo-1.png" },
  { id: "2", name: "Партнёр 2", logo: "/images/partners/logo-2.png" },
  { id: "3", name: "Партнёр 3", logo: "/images/partners/logo-3.png" },
  { id: "4", name: "Партнёр 4", logo: "/images/partners/logo-4.png" },
  { id: "5", name: "Партнёр 5", logo: "/images/partners/logo-5.png" },
  { id: "6", name: "Партнёр 6", logo: "/images/partners/logo-6.png" }
];
