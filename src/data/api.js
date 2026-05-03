// Real product names by category
// Real product names by category
import { PRODUCTS } from './products.js'

const productNamesByCategory = {
  Shoes: [
    'Pro Runner Elite',
    'Urban Trail Hiker',
    'Street Glide Low',
    'Canvas Comfort Zone',
    'Performance Mesh',
    'Retro Basketball High',
    'Desert Boot Classic',
    'Slip-On Express',
    'All-Terrain Adventure',
    'City Commute Step',
    'Cushion Cloud Walk',
    'Minimalist Flex',
    'Ultra Light Runner',
    'Classic Leather Loafer',
    'Waterproof Trail Boot',
  ],
  Streetwear: [
    'Tokyo Underground Hoodie',
    'Brooklyn Oversized Jacket',
    'Neon Vibes Crewneck',
    'Vintage Wash Tee',
    'Premium Sweatshirt',
    'Essential Bomber',
    'Urban Windbreaker',
    'Retro Tracksuit',
    'Modern Cardigan',
    'Street Artist Vest',
    'All-Weather Parka',
    'Relaxed Fit Shirt',
    'Graphic Logo Tee',
    'Heavyweight Cotton Hoodie',
    'Utility Cargo Pants',
  ],
  Accessories: [
    'Leather Messenger Bag',
    'Canvas Crossbody Pack',
    'Stainless Steel Watch',
    'Minimalist Wallet',
    'Travel Sunglasses',
    'Premium Backpack Pro',
    'Vintage Fedora Hat',
    'Silk Scarf Collection',
    'Tactical Belt System',
    'Phone Mount Grip',
    'Portable Charger Pack',
    'Canvas Tote Carrier',
    'Gold Chain Necklace',
    'Beanie Knit Hat',
    'Leather Card Holder',
  ],
  Tech: [
    'Sonic Pro Earbuds',
    'Wireless Charger Pad',
    'Smartwatch X Series',
    'Portable Speaker Max',
    'USB-C Hub Station',
    'Screen Protector Pro',
    'Cooling Phone Stand',
    'Night Vision Camera',
    'Bluetooth Headphones',
    'Gaming Controller Pro',
    'Power Bank Ultra',
    'Tech Organizer Case',
    'Mechanical Keyboard',
    'Precision Gaming Mouse',
    'Dual Monitor Stand',
  ],
  Automobiles: [
    'Luxury Sedan S-Class',
    'Electric Compact E-1',
    'Classic Muscle V8',
    'Urban SUV Explorer',
    'Hybrid City Cruiser',
    'Off-Road Adventurer 4x4',
    'Sport Coupe Turbo',
    'Electric Supercar Zenith',
  ],
  New: [
    'Limited Drop Hoodie',
    'Exclusive Collab Tee',
    'Season Highlight Jacket',
    'Fresh Drop Sneaker',
    'New Era Cap',
    'Debut Collection Shirt',
    'Launch Edition Watch',
    'Premiere Bag Design',
    'First Run Backpack',
    'Novel Tech Accessory',
    'Fresh Vibes Sweater',
    'Trending Statement Piece',
  ],
}

const categories = ['Shoes', 'Streetwear', 'Accessories', 'Tech', 'Automobiles', 'New']

// Realistic descriptions
const descriptions = [
  'Premium quality crafted with attention to detail. Perfect for everyday use with durability guaranteed.',
  'Designed for modern lifestyle with a focus on comfort and style. Engineered for performance.',
  'Carefully selected materials ensure long-lasting quality. Built to withstand daily wear and tear.',
  'Combines functionality with sleek aesthetics. Ideal for both casual and professional settings.',
  'Expert craftsmanship meets contemporary design. A versatile choice for any occasion.',
  'High-performance material with superior comfort. Designed for those who demand excellence.',
  'Innovative design with practical features. Transforms your daily routine into an experience.',
  'Precision engineered for optimal performance. Built with premium materials for longevity.',
]

const priceRanges = {
  Shoes: { min: 89, max: 179 },
  Streetwear: { min: 59, max: 159 },
  Accessories: { min: 19, max: 99 },
  Tech: { min: 79, max: 249 },
  Automobiles: { min: 25000, max: 85000 },
  New: { min: 49, max: 199 },
}

function generateRandomPrice(category) {
  const range = priceRanges[category] || { min: 50, max: 150 }
  const price = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min
  const compareAt = price + Math.floor(Math.random() * 60) + 20
  return { price, compareAt: Math.random() > 0.4 ? compareAt : undefined }
}

function generateRating() {
  return parseFloat((3.8 + Math.random() * 1.2).toFixed(1))
}

function generateReviews() {
  return Math.floor(Math.random() * 500) + 20
}

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function getProductName(category, index) {
  const names = productNamesByCategory[category] || productNamesByCategory['New']
  return names[index % names.length]
}

const productToUnsplashId = {
  // Shoes
  'Pro Runner Elite': '1542291026-41525a5501dd',
  'Urban Trail Hiker': '1551107696-a4b0c5a0d9a2',
  'Street Glide Low': '1525966222134-fcfa99b8ae77',
  'Canvas Comfort Zone': '1560769629-975ec94e6a86',
  'Performance Mesh': '1460353581640-c78a1961ae01',
  'Retro Basketball High': '1515955656352-a1fe3ff51137',
  'Desert Boot Classic': '1562183241-b937e95585b6',
  'Slip-On Express': '1533681018184-68bd1d8f39fe',
  'All-Terrain Adventure': '1520639889427-8c87600df61e',
  'City Commute Step': '1549298916-b41d501d3772',
  'Cushion Cloud Walk': '1595950653106-6c9ebd614d3a',
  'Minimalist Flex': '1500353391678-5e638d473452',
  'Ultra Light Runner': '1542291026-41525a5501dd',
  'Classic Leather Loafer': '1549298916-b41d501d3772',
  'Waterproof Trail Boot': '1551107696-a4b0c5a0d9a2',
  
  // Streetwear
  'Tokyo Underground Hoodie': '1556821840-3a63f95609a7',
  'Brooklyn Oversized Jacket': '1591047134402-23bbddbc4a58',
  'Neon Vibes Crewneck': '1566206091558-7f218ff7f14b',
  'Vintage Wash Tee': '1521572267360-ee0c2909d518',
  'Premium Sweatshirt': '1556821741-e377447e12c4',
  'Essential Bomber': '1548883354-94bcfe321cbb',
  'Urban Windbreaker': '1544022613-e845a7b78a02',
  'Retro Tracksuit': '1485462279146-0f9aa9362217',
  'Modern Cardigan': '1516762689617-e1cffdec4a4c',
  'Street Artist Vest': '1509941943102-10c200295654',
  'All-Weather Parka': '1539533330922-71052326792f',
  'Relaxed Fit Shirt': '1596755091778-944ad7c50a12',
  'Graphic Logo Tee': '1521572267360-ee0c2909d518',
  'Heavyweight Cotton Hoodie': '1556821840-3a63f95609a7',
  'Utility Cargo Pants': '1591047134402-23bbddbc4a58',
  
  // Accessories
  'Leather Messenger Bag': '1548036328-c9fa89d128fa',
  'Canvas Crossbody Pack': '1614179666191-28519e99276d',
  'Stainless Steel Watch': '1523275335684-37898b6baf30',
  'Minimalist Wallet': '1627123430480-154a0989c79d',
  'Travel Sunglasses': '1511499767370-d898b3d8575b',
  'Premium Backpack Pro': '1553062400-697a6d8b0ce3',
  'Vintage Fedora Hat': '1521369909029-2af588262954',
  'Silk Scarf Collection': '1585487000160-c9681403f730',
  'Tactical Belt System': '1605518295037-dc719030c6f2',
  'Phone Mount Grip': '1511707171634-5f897ff02aa9',
  'Portable Charger Pack': '1609040333211-199a36d93463',
  'Canvas Tote Carrier': '1544816159-2c51c556d624',
  'Gold Chain Necklace': '1523170335258-f5ed11844a49',
  'Beanie Knit Hat': '1521369909029-2af588262954',
  'Leather Card Holder': '1627123430480-154a0989c79d',
  
  // Tech
  'Sonic Pro Earbuds': '1585386959984-a41552231693',
  'Wireless Charger Pad': '1606132338167-9d7a22e840d2',
  'Smartwatch X Series': '1544117518661-fb356820ff5d',
  'Portable Speaker Max': '1608043139303-4819f6218ed2',
  'USB-C Hub Station': '1586210579064-b83c50a693c8',
  'Screen Protector Pro': '1611186871348-31522521f75c',
  'Cooling Phone Stand': '1586773860497-483249573679',
  'Night Vision Camera': '1516035069171-461d28a9944b',
  'Bluetooth Headphones': '1505740420928-5e560c06d30e',
  'Gaming Controller Pro': '1538131372441-27dc09f18510',
  'Power Bank Ultra': '1591815165821-45d30005391a',
  'Tech Organizer Case': '1615655403063-da30722c6680',
  'Mechanical Keyboard': '1511467611108-041e1795c29f',
  'Precision Gaming Mouse': '1527443154491-c93a65a544b1',
  'Dual Monitor Stand': '1586210579064-b83c50a693c8',

  // Automobiles
  'Luxury Sedan S-Class': '1503376780353-b8de9b21f397',
  'Electric Compact E-1': '1593941707882-a5bba14938c7',
  'Classic Muscle V8': '1492144531280-a245d7996443',
  'Urban SUV Explorer': '1533473359331-0135ef1b58bf',
  'Hybrid City Cruiser': '1541899481282-d53b6c3843d1',
  'Off-Road Adventurer 4x4': '1533473359331-0135ef1b58bf',
  'Sport Coupe Turbo': '1494976388531-d105e71d5c8f',
  'Electric Supercar Zenith': '1494905998402-395d53920b24',
  
  // New
  'Limited Drop Hoodie': '1556821840-3a63f95609a7',
  'Exclusive Collab Tee': '1521572267360-ee0c2909d518',
  'Season Highlight Jacket': '1591047134402-23bbddbc4a58',
  'Fresh Drop Sneaker': '1542291026-41525a5501dd',
  'New Era Cap': '1521369909029-2af588262954',
  'Debut Collection Shirt': '1596755091778-944ad7c50a12',
  'Launch Edition Watch': '1523275335684-37898b6baf30',
  'Premiere Bag Design': '1548036328-c9fa89d128fa',
  'First Run Backpack': '1553062400-697a6d8b0ce3',
  'Novel Tech Accessory': '1615655403063-da30722c6680',
  'Fresh Vibes Sweater': '1516762689617-e1cffdec4a4c',
  'Trending Statement Piece': '1551488831-00ddcb6c6bd3',
}

function getProductImage(name, category, index) {
  const id = productToUnsplashId[name] || '1523275335684-37898b6baf30'
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`
}

export async function fetchProductsFromAPI() {
  try {
    // Fetch more photos to accommodate more products
    const response = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=100')
    const photos = await response.json()

    // Transform photos into products
    const products = photos.map((photo, index) => {
      const category = categories[index % categories.length]
      const name = getProductName(category, index)
      const { price, compareAt } = generateRandomPrice(category)
      
      return {
        id: `p_${photo.id}`,
        name,
        category,
        price,
        compareAt,
        rating: generateRating(),
        reviews: generateReviews(),
        tags: [
          category.toLowerCase(),
          ['premium', 'bestseller', 'trending', 'exclusive'][Math.floor(Math.random() * 4)],
        ],
        colors: [
          'Black',
          'White',
          'Navy',
          'Charcoal',
          'Stone',
        ].slice(0, Math.floor(Math.random() * 3) + 1),
        image: getProductImage(name, category, index),
        description: getRandomElement(descriptions),
      }
    })

    return products
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

// Fallback static products if API fails
const fallbackProducts = [
  {
    id: 'p_1',
    name: 'Pro Runner Elite',
    category: 'Shoes',
    price: 129.0,
    compareAt: 159.0,
    rating: 4.7,
    reviews: 312,
    tags: ['premium', 'trending'],
    colors: ['Black', 'White', 'Navy'],
    image: 'https://loremflickr.com/800/800/sneakers?lock=1',
    description: 'Premium quality crafted with attention to detail. Perfect for everyday use.',
  },
]

export const CATEGORIES = categories

export async function loadProducts() {
  // Return products directly from products.js
  return new Promise((resolve) => {
    setTimeout(() => resolve(PRODUCTS), 500)
  })
}
