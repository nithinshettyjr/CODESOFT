/**
 * Extended product data for the ecommerce application
 * This file contains additional products beyond what's in HomeScreen.js
 */

const extendedProducts = [
  // Original products from HomeScreen.js - DO NOT MODIFY THESE
  {
    _id: '1',
    name: 'Apple AirPods Pro (2nd Generation)',
    imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434',
    description:
      'Active Noise Cancellation, Transparency mode, Personalized Spatial Audio with dynamic head tracking.',
    brand: 'Apple',
    category: 'Audio',
    price: 249.99,
    countInStock: 15,
    rating: 4.8,
    numReviews: 2453,
  },
  {
    _id: '2',
    name: 'iPhone 15 Pro Max - 1TB',
    imageUrl: 'https://images.unsplash.com/photo-1696568324965-1ff5548d8e5b',
    description:
      'A17 Pro chip, 48MP camera with 5x optical zoom, Titanium design, Action button, All-day battery life.',
    brand: 'Apple',
    category: 'Smartphones',
    price: 1599.99,
    countInStock: 7,
    rating: 4.9,
    numReviews: 1208,
  },
  {
    _id: '3',
    name: 'Canon EOS R6 Mark II Mirrorless Camera',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32',
    description:
      '24.2MP Full-Frame CMOS Sensor, 4K60p and FHD 180p Video Recording, Up to 12 fps Shooting with Mechanical Shutter.',
    brand: 'Canon',
    category: 'Cameras',
    price: 2499.99,
    countInStock: 5,
    rating: 4.7,
    numReviews: 324,
  },
  {
    _id: '4',
    name: 'Sony PlayStation 5 Pro Console',
    imageUrl: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e',
    description:
      'Enhanced GPU performance, 8K support, 120fps gameplay, 3D audio technology, Ultra-high speed SSD.',
    brand: 'Sony',
    category: 'Gaming',
    price: 699.99,
    countInStock: 11,
    rating: 5.0,
    numReviews: 892,
  },
  {
    _id: '5',
    name: 'Samsung 98" Neo QLED 8K Smart TV',
    imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6',
    description:
      'Neural Quantum Processor 8K, Infinity Screen, Anti-Reflection screen, Object Tracking Sound Pro, Motion Xcelerator Turbo+.',
    brand: 'Samsung',
    category: 'TVs',
    price: 14999.99,
    countInStock: 2,
    rating: 4.9,
    numReviews: 56,
  },
  {
    _id: '6',
    name: 'DJI Mavic 3 Pro Drone',
    imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f',
    description:
      'Hasselblad camera with 4/3 CMOS, 28x hybrid zoom, 46 minutes max flight time, advanced RTH, omnidirectional obstacle sensing.',
    brand: 'DJI',
    category: 'Drones',
    price: 2199.99,
    countInStock: 8,
    rating: 4.8,
    numReviews: 214,
  },
  {
    _id: '7',
    name: 'Bose QuietComfort Ultra Headphones',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    description:
      'World-class noise cancellation, Immersive spatial audio, Up to 24 hours of battery life, Premium comfort.',
    brand: 'Bose',
    category: 'Audio',
    price: 429.99,
    countInStock: 25,
    rating: 4.7,
    numReviews: 735,
  },
  {
    _id: '8',
    name: 'ASUS ROG Strix G17 Gaming Laptop',
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45',
    description:
      'AMD Ryzen 9 7945HX, NVIDIA GeForce RTX 4090, 32GB DDR5, 2TB PCIe SSD, 17.3" QHD 240Hz Display.',
    brand: 'ASUS',
    category: 'Computers',
    price: 3499.99,
    countInStock: 4,
    rating: 4.8,
    numReviews: 129,
  },
  
  // Additional products - ADD MORE PRODUCTS HERE
  {
    _id: '9',
    name: 'Google Pixel 8 Pro - 512GB',
    imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97',
    description:
      'Tensor G3 chip, 50MP main camera with Super Res Zoom, 6.7" Super Actua display, 24-hour battery life, IP68 water resistance.',
    brand: 'Google',
    category: 'Smartphones',
    price: 1099.99,
    countInStock: 12,
    rating: 4.7,
    numReviews: 463,
  },
  {
    _id: '10',
    name: 'Apple MacBook Pro 16" M3 Max',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
    description:
      'M3 Max chip with 16-core CPU, 40-core GPU, 64GB unified memory, 4TB SSD, Liquid Retina XDR display, 22 hours of battery life.',
    brand: 'Apple',
    category: 'Computers',
    price: 4299.99,
    countInStock: 3,
    rating: 4.9,
    numReviews: 321,
  },
  {
    _id: '11',
    name: 'Samsung Galaxy Z Fold 5',
    imageUrl: 'https://images.unsplash.com/photo-1578598336057-6c469f6b5d8a',
    description:
      'Foldable Dynamic AMOLED 2X display, Snapdragon 8 Gen 2, 12GB RAM, 512GB storage, Triple rear camera system, S Pen compatible.',
    brand: 'Samsung',
    category: 'Smartphones',
    price: 1899.99,
    countInStock: 7,
    rating: 4.6,
    numReviews: 185,
  },
  {
    _id: '12',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b',
    description:
      'Industry-leading noise cancellation, Crystal clear calling, Up to 30 hours battery life, Premium comfort design, Multi-point connection.',
    brand: 'Sony',
    category: 'Audio',
    price: 399.99,
    countInStock: 18,
    rating: 4.8,
    numReviews: 1243,
  },
  {
    _id: '13',
    name: 'LG C3 65" OLED 4K Smart TV',
    imageUrl: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1',
    description:
      'OLED evo technology, α9 Gen6 AI Processor 4K, Dolby Vision & Atmos, NVIDIA G-SYNC, 4 HDMI 2.1 ports, webOS 23.',
    brand: 'LG',
    category: 'TVs',
    price: 2499.99,
    countInStock: 9,
    rating: 4.9,
    numReviews: 872,
  },
  {
    _id: '14',
    name: 'Apple iPad Pro 13" M2',
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0',
    description:
      'M2 chip, 13-inch Liquid Retina XDR display, ProMotion and True Tone, 12MP Ultra Wide front camera with Center Stage.',
    brand: 'Apple',
    category: 'Tablets',
    price: 1299.99,
    countInStock: 15,
    rating: 4.8,
    numReviews: 653,
  },
  {
    _id: '15',
    name: 'Dell XPS 15 Laptop',
    imageUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed',
    description:
      'Intel Core i9-13900H, 15.6" 4K OLED touch display, 32GB RAM, 1TB SSD, NVIDIA GeForce RTX 4070, Windows 11 Pro.',
    brand: 'Dell',
    category: 'Computers',
    price: 2799.99,
    countInStock: 6,
    rating: 4.7,
    numReviews: 231,
  },
  {
    _id: '16',
    name: 'GoPro HERO12 Black',
    imageUrl: 'https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e',
    description:
      '5.3K60 Video, 27MP Photos, HyperSmooth 6.0 Stabilization, Waterproof 33ft, 8:7 Aspect Ratio, HDR, Wireless Streaming.',
    brand: 'GoPro',
    category: 'Cameras',
    price: 399.99,
    countInStock: 22,
    rating: 4.6,
    numReviews: 487,
  },
  {
    _id: '17',
    name: 'Nintendo Switch OLED Model',
    imageUrl: 'https://images.unsplash.com/photo-1614925379183-10ce42485517',
    description:
      '7-inch OLED screen, Enhanced audio, 64GB internal storage, Wired LAN port in dock, Wide adjustable stand.',
    brand: 'Nintendo',
    category: 'Gaming',
    price: 349.99,
    countInStock: 14,
    rating: 4.8,
    numReviews: 1876,
  },
  {
    _id: '18',
    name: 'Microsoft Surface Laptop Studio',
    imageUrl: 'https://images.unsplash.com/photo-1625242662167-9ba73d268be0',
    description:
      '14.4" touchscreen, Intel Core i7, 32GB RAM, 1TB SSD, NVIDIA GeForce RTX 3050 Ti, Dynamic Woven Hinge.',
    brand: 'Microsoft',
    category: 'Computers',
    price: 2499.99,
    countInStock: 5,
    rating: 4.7,
    numReviews: 142,
  },
  {
    _id: '19',
    name: 'Sonos Arc Premium Smart Soundbar',
    imageUrl: 'https://images.unsplash.com/photo-1558089687-f282ffcbc0d4',
    description:
      '3D sound with Dolby Atmos, Eleven high-performance drivers, Trueplay tuning technology, Voice control with Alexa and Google Assistant.',
    brand: 'Sonos',
    category: 'Audio',
    price: 899.99,
    countInStock: 8,
    rating: 4.8,
    numReviews: 325,
  },
  {
    _id: '20',
    name: 'Oculus Quest 3 VR Headset',
    imageUrl: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac',
    description:
      'Snapdragon XR2 Gen 2, 128GB storage, 4K+ Infinite Display, Mixed reality passthrough, New Touch Plus controllers.',
    brand: 'Meta',
    category: 'Gaming',
    price: 499.99,
    countInStock: 10,
    rating: 4.9,
    numReviews: 213,
  },
  {
    _id: '21',
    name: 'Samsung Galaxy Watch6 Classic',
    imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a',
    description:
      '47mm Stainless Steel, BioActive Sensor, Body Composition Analysis, Advanced Sleep Coaching, IP68 water resistance.',
    brand: 'Samsung',
    category: 'Wearables',
    price: 399.99,
    countInStock: 24,
    rating: 4.6,
    numReviews: 352,
  },
  {
    _id: '22',
    name: 'Dyson V15 Detect Absolute',
    imageUrl: 'https://images.unsplash.com/photo-1603123853880-a92fafb7809f',
    description:
      'Laser dust detection, Piezo sensor, Hyperdymium motor, Up to 60 minutes run time, HEPA filtration, LCD screen.',
    brand: 'Dyson',
    category: 'Home Appliances',
    price: 749.99,
    countInStock: 7,
    rating: 4.8,
    numReviews: 427,
  },
  {
    _id: '23',
    name: 'Nikon Z9 Mirrorless Camera',
    imageUrl: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd',
    description:
      '45.7MP stacked CMOS sensor, 8K30p video recording, 120fps continuous shooting, 3D tracking AF, 5-axis in-body stabilization.',
    brand: 'Nikon',
    category: 'Cameras',
    price: 5499.99,
    countInStock: 3,
    rating: 4.9,
    numReviews: 87,
  },
  {
    _id: '24',
    name: 'Philips Hue Starter Kit',
    imageUrl: 'https://images.unsplash.com/photo-1573770012830-4d5bb688e3c0',
    description:
      '4 color smart bulbs, Bridge included, 16 million colors, Voice control with Alexa and Google Assistant, Create custom scenes.',
    brand: 'Philips',
    category: 'Smart Home',
    price: 199.99,
    countInStock: 18,
    rating: 4.7,
    numReviews: 692,
  },
  {
    _id: '25',
    name: 'Razer Blade 18 Gaming Laptop',
    imageUrl: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6',
    description:
      '18" QHD+ 240Hz display, Intel Core i9-13950HX, NVIDIA RTX 4090, 64GB DDR5, 2TB SSD, Vapor Chamber Cooling.',
    brand: 'Razer',
    category: 'Computers',
    price: 4499.99,
    countInStock: 2,
    rating: 4.8,
    numReviews: 54,
  },
  {
    _id: '26',
    name: 'Garmin Fenix 7X Solar',
    imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a',
    description:
      'Multi-band GPS, 51mm case, Solar charging lens, Real-time stamina, Multi-continental maps, 37-day battery life.',
    brand: 'Garmin',
    category: 'Wearables',
    price: 899.99,
    countInStock: 9,
    rating: 4.9,
    numReviews: 218,
  },
  {
    _id: '27',
    name: 'LG Gram 17" Ultralight Laptop',
    imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302',
    description:
      'Intel Core i7-1360P, 17" IPS display, 32GB RAM, 1TB SSD, Under 3 lbs, 19.5-hour battery life, Windows 11.',
    brand: 'LG',
    category: 'Computers',
    price: 1799.99,
    countInStock: 7,
    rating: 4.7,
    numReviews: 124,
  },
  {
    _id: '28',
    name: 'Samsung Odyssey G9 49" Curved Gaming Monitor',
    imageUrl: 'https://images.unsplash.com/photo-1527443195645-1133f7f28990',
    description:
      'Dual QHD 5120x1440 resolution, 240Hz refresh rate, 1ms response time, 1000R curve, QLED technology, HDR10+.',
    brand: 'Samsung',
    category: 'Monitors',
    price: 1499.99,
    countInStock: 4,
    rating: 4.8,
    numReviews: 176,
  },
  {
    _id: '29',
    name: 'Bose Smart Soundbar 900',
    imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d',
    description:
      'Dolby Atmos, Proprietary PhaseGuide technology, QuietPort, Voice assistants built-in, Multi-room capability.',
    brand: 'Bose',
    category: 'Audio',
    price: 899.99,
    countInStock: 11,
    rating: 4.7,
    numReviews: 312,
  },
  {
    _id: '30',
    name: 'Breville Barista Express Espresso Machine',
    imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6',
    description:
      'Integrated conical burr grinder, Digital temperature control, Micro-foam milk texturing, 15 Bar Italian pump.',
    brand: 'Breville',
    category: 'Kitchen Appliances',
    price: 699.99,
    countInStock: 6,
    rating: 4.8,
    numReviews: 845,
  },
  {
    _id: '31',
    name: 'DJI Air 3 Drone Fly More Combo',
    imageUrl: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31',
    description:
      'Dual camera system, 4K/60fps video, 3-axis gimbal, 46-minute max flight time, Omnidirectional obstacle sensing.',
    brand: 'DJI',
    category: 'Drones',
    price: 1299.99,
    countInStock: 5,
    rating: 4.7,
    numReviews: 134,
  },
  {
    _id: '32',
    name: 'Bang & Olufsen Beoplay H95 Headphones',
    imageUrl: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29',
    description:
      'Adaptive ANC, Lambskin ear cushions, Titanium drivers, 38-hour battery life, Aluminum touch interface.',
    brand: 'Bang & Olufsen',
    category: 'Audio',
    price: 1199.99,
    countInStock: 3,
    rating: 4.8,
    numReviews: 67,
  },
  {
    _id: '33',
    name: 'Fitbit Sense 2 Advanced Smartwatch',
    imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1',
    description:
      'ECG app, EDA Scan for stress management, 6+ day battery life, Built-in GPS, Skin temperature sensor.',
    brand: 'Fitbit',
    category: 'Wearables',
    price: 299.99,
    countInStock: 14,
    rating: 4.5,
    numReviews: 526,
  },
  {
    _id: '34',
    name: 'Sonos Five Premium Speaker',
    imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d',
    description:
      'Unparalleled audio quality, Line-in for turntables or other devices, Stereo pairing, Humidity resistant.',
    brand: 'Sonos',
    category: 'Audio',
    price: 549.99,
    countInStock: 9,
    rating: 4.8,
    numReviews: 273,
  },
  {
    _id: '35',
    name: 'Samsung Galaxy Tab S9 Ultra',
    imageUrl: 'https://images.unsplash.com/photo-1581993192008-63e896f4f744',
    description:
      '14.6" Dynamic AMOLED 2X display, Snapdragon 8 Gen 2, 16GB RAM, 1TB storage, S Pen included, IP68 water resistance.',
    brand: 'Samsung',
    category: 'Tablets',
    price: 1399.99,
    countInStock: 7,
    rating: 4.8,
    numReviews: 164,
  },
  {
    _id: '36',
    name: 'Logitech MX Master 3S Mouse',
    imageUrl: 'https://images.unsplash.com/photo-1605773527852-c546a8584ea3',
    description:
      '8K DPI sensor, Quiet clicks, MagSpeed scrolling, Multi-device control, USB-C quick charging.',
    brand: 'Logitech',
    category: 'Computer Accessories',
    price: 99.99,
    countInStock: 21,
    rating: 4.7,
    numReviews: 829,
  }
];

// Categorized by product type for easier filtering
const productCategories = [
  {
    id: 'smartphones',
    name: 'Smartphones',
    description: 'Latest smartphones from Apple, Samsung, Google, and more.',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02ff9'
  },
  {
    id: 'computers',
    name: 'Computers & Laptops',
    description: 'Powerful computers and laptops for work and gaming.',
    imageUrl: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d'
  },
  {
    id: 'audio',
    name: 'Audio',
    description: 'Headphones, earbuds, speakers, and sound systems.',
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b'
  },
  {
    id: 'tvs',
    name: 'TVs & Home Theater',
    description: 'Smart TVs, soundbars, and home theater systems.',
    imageUrl: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1'
  },
  {
    id: 'cameras',
    name: 'Cameras & Photography',
    description: 'Digital cameras, DSLRs, mirrorless, and accessories.',
    imageUrl: 'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c'
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Consoles, controllers, and gaming accessories.',
    imageUrl: 'https://images.unsplash.com/photo-1605901309584-818e25960a8f'
  },
  {
    id: 'wearables',
    name: 'Wearables',
    description: 'Smartwatches, fitness trackers, and health devices.',
    imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a'
  },
  {
    id: 'tablets',
    name: 'Tablets',
    description: 'iPads, Android tablets, and accessories.',
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0'
  }
];

export { extendedProducts, productCategories };