// js/data.js

const products = [
  {
    id: 1,
    title: 'Видеокарта RTX 4060',
    category: 'electronics',
    categoryName: 'Электроника',
    price: 29990,
    discountPercent: 10,
    rating: 4.7,
    isAvailable: true,
    image: 'images/product-1.jpg',
    description: 'Видеокарта Nvidia RTЧ 4060.'
  },
  {
    id: 2,
    title: 'Электрический чайник',
    category: 'kitchen',
    categoryName: 'Бытовая Электроника',
    price: 3990,
    discountPercent: 0,
    rating: 4.5,
    isAvailable: true,
    image: 'images/product-2.jpg',
    description: 'Умный чайник с поддержанием температуры.'
  },
  {
    id: 3,
    title: 'Робот пылесос',
    category: 'home',
    categoryName: 'Дом',
    price: 14990,
    discountPercent: 15,
    rating: 2.8,
    isAvailable: false,
    image: 'images/product-3.jpg',
    description: 'Автоматический робот-пылесос с влажной уборкой.'
  },
  {
    id: 4,
    title: 'Умная лампа LightSpace',
    category: 'home',
    categoryName: 'Дом',
    price: 2990,
    discountPercent: 5,
    rating: 4.4,
    isAvailable: true,
    image: 'images/product-4.jpg',
    description: 'Лампа с управлением со смартфона и сменой цвета.'
  },
  {
    id: 5,
    title: 'Наушники',
    category: 'audio',
    categoryName: 'Аудио',
    price: 7990,
    discountPercent: 10,
    rating: 4.6,
    isAvailable: true,
    image: 'images/product-5.jpg',
    description: 'Беспроводные наушники с шумоподавлением.'
  },
  {
    id: 6,
    title: 'Компьютерная мышка',
    category: 'electronics',
    categoryName: 'Электроника',
    price: 5990,
    discountPercent: 0,
    rating: 4.3,
    isAvailable: false,
    image: 'images/product-6.jpg',
    description: 'Мощная колонка для вечеринок и прогулок.'
  },
  {
    id: 7,
    title: 'Умные часы FitTrack',
    category: 'electronics',
    categoryName: 'Электроника',
    price: 12990,
    discountPercent: 0,
    rating: 4.9,
    isAvailable: true,
    image: 'images/product-7.jpg',
    description: 'Фитнес-браслет с пульсометром и шагомером.'
  },
  {
    id: 8,
    title: 'Микроволновая печь',
    category: 'kitchen',
    categoryName: 'Бытовая Электроника',
    price: 8990,
    discountPercent: 20,
    rating: 4.2,
    isAvailable: true,
    image: 'images/product-8.jpg',
    description: 'Компактная микроволновка для быстрого разогрева.'
  }
];

window.productsData = products;