const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '../.env') });

const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const Settings = require('../models/Settings');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');

const img = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const seed = async () => {
  await connectDB();

  console.log('Clearing existing data...');
  await Promise.all([
    User.deleteMany(),
    Category.deleteMany(),
    Product.deleteMany(),
    Coupon.deleteMany(),
    Settings.deleteMany(),
    Cart.deleteMany(),
    Wishlist.deleteMany(),
  ]);

  await User.create({
    name: 'NVI Admin',
    email: 'admin@nvi.shop',
    password: 'admin123',
    phone: '615000001',
    role: 'admin',
  });

  const customer = await User.create({
    name: 'Omar Customer',
    email: 'customer@nvi.shop',
    password: 'customer123',
    phone: '615000002',
    role: 'customer',
    address: {
      street: 'Makka Al-Mukarama Road',
      city: 'Mogadishu',
      state: 'Banaadir',
      country: 'Somalia',
      zipCode: '0000',
    },
  });

  await Cart.create({ user: customer._id, items: [] });
  await Wishlist.create({ user: customer._id, products: [] });

  // Clear shopping departments (qaab cashari / organized sections)
  const categoryData = [
    {
      name: 'Suudhka Ragga',
      description: 'Qaybta suudhka ragga: suit formal, blazer, iyo set complete.',
      image: img('photo-1594938298603-c8148c4dae35'),
    },
    {
      name: 'Dharka Dumarka',
      description: 'Qaybta dharka dumarka: Dirac, baatiyo, jaacket, iyo fashion.',
      image: img('photo-1483985988355-763728e1935b'),
    },
    {
      name: 'Dharka Ragga',
      description: 'Qaybta dharka ragga: shaati, surwaal, jaacket, iyo casual.',
      image: img('photo-1490578474895-699cd4e2cf59'),
    },
    {
      name: 'Kabaha Dumarka',
      description: 'Qaybta kabaha dumarka: heels, flats, sneakers, iyo sandals.',
      image: img('photo-1543163521-1bf539c55dd2'),
    },
    {
      name: 'Kabaha Ragga',
      description: 'Qaybta kabaha ragga: formal, sneakers, iyo boots.',
      image: img('photo-1549298916-b41d501d3772'),
    },
    {
      name: 'Ciyaalka',
      description: 'Qaybta ciyaalka: dhar, kabo, iyo alaabta carruurta.',
      image: img('photo-1503919545889-aef636e10ad4'),
    },
    {
      name: 'Elektarooniga',
      description: 'Qaybta elektarooniga: telefoon, laptop, headphones, iyo gadgets.',
      image: img('photo-1498049794561-7780e7231661'),
    },
    {
      name: 'Quruxda & Daryeelka',
      description: 'Qaybta quruxda: skincare, cadarka, iyo daryeelka maqaarka.',
      image: img('photo-1596462502278-27bfdc403348'),
    },
  ];

  const categories = [];
  for (const cat of categoryData) {
    categories.push(await Category.create(cat));
  }

  const [menSuits, womenWear, menWear, womenShoes, menShoes, kids, electronics, beauty] = categories;

  const products = [
    // --- SUUDHKA RAGGA ---
    {
      name: 'Classic Black Suit',
      description: 'Suudh madow oo classic ah — jacket + surwaal, ku habboon aroos iyo shaqo.',
      shortDescription: 'Suudh madow classic',
      price: 189.0,
      compareAtPrice: 249.0,
      category: menSuits._id,
      images: [img('photo-1594938298603-c8148c4dae35')],
      stock: 25,
      sku: 'NVI-ST-001',
      brand: 'NVI Formal',
      tags: ['suit', 'suudh', 'men', 'formal'],
      featured: true,
      rating: 4.8,
      numReviews: 22,
    },
    {
      name: 'Navy Blue Slim Suit',
      description: 'Suudh navy slim fit — casri, raaxo leh, iyo professional look.',
      shortDescription: 'Suudh navy slim',
      price: 210.0,
      compareAtPrice: 280.0,
      category: menSuits._id,
      images: [img('photo-1507679799987-c73779587ccf')],
      stock: 20,
      sku: 'NVI-ST-002',
      brand: 'Urban Form',
      tags: ['suit', 'suudh', 'navy', 'men'],
      featured: true,
      rating: 4.7,
      numReviews: 18,
    },
    {
      name: 'Grey Formal Blazer Set',
      description: 'Blazer grey + trousers set — midab mid ah, quality fabric.',
      shortDescription: 'Grey blazer set',
      price: 165.0,
      compareAtPrice: 220.0,
      category: menSuits._id,
      images: [img('photo-1617137984095-74ce4fb3ab64')],
      stock: 30,
      sku: 'NVI-ST-003',
      brand: 'Oxford',
      tags: ['blazer', 'suudh', 'men'],
      featured: false,
      rating: 4.5,
      numReviews: 11,
    },

    // --- DHARKA DUMARKA ---
    {
      name: 'Elegant Dirac Dress',
      description: 'Dirac casri ah oo soft fabric leh — ku habboon aroosyo iyo munaasabadaha.',
      shortDescription: 'Dirac elegant',
      price: 79.0,
      compareAtPrice: 110.0,
      category: womenWear._id,
      images: [img('photo-1595777457583-95e059d581b8')],
      stock: 35,
      sku: 'NVI-WD-001',
      brand: 'NVI Atelier',
      tags: ['dirac', 'women', 'dress'],
      featured: true,
      rating: 4.9,
      numReviews: 31,
    },
    {
      name: 'Soft Hijab Scarf Set',
      description: 'Set of premium soft hijab scarves in neutral colors for daily wear.',
      shortDescription: 'Hijab scarf set',
      price: 29.0,
      compareAtPrice: 42.0,
      category: womenWear._id,
      images: [img('photo-1601925260368-ae2f83cf8b7f')],
      stock: 80,
      sku: 'NVI-WD-002',
      brand: 'Noor',
      tags: ['hijab', 'scarf', 'women'],
      featured: true,
      rating: 4.7,
      numReviews: 44,
    },
    {
      name: 'Women Linen Blouse',
      description: 'Breathable linen blouse with a relaxed fit — light and elegant.',
      shortDescription: 'Linen blouse',
      price: 49.0,
      compareAtPrice: 69.0,
      category: womenWear._id,
      images: [img('photo-1434389677669-e08b4cac3105')],
      stock: 42,
      sku: 'NVI-WD-003',
      brand: 'Coastal',
      tags: ['blouse', 'linen'],
      featured: false,
      rating: 4.5,
      numReviews: 16,
    },

    // --- DHARKA RAGGA ---
    {
      name: 'Classic Men Shirt',
      description: 'Shaati rag oo classic ah — cotton quality, ku habboon shaqo iyo casual.',
      shortDescription: 'Cotton men shirt',
      price: 45.0,
      compareAtPrice: 60.0,
      category: menWear._id,
      images: [img('photo-1596755094514-f87e34085b2c')],
      stock: 50,
      sku: 'NVI-MD-001',
      brand: 'Stride',
      tags: ['shirt', 'men'],
      featured: true,
      rating: 4.6,
      numReviews: 27,
    },
    {
      name: 'Slim Fit Trousers',
      description: 'Surwaal slim fit oo raaxo leh — midab madow iyo navy.',
      shortDescription: 'Slim trousers',
      price: 55.0,
      compareAtPrice: 75.0,
      category: menWear._id,
      images: [img('photo-1473966968600-fa801b869a1a')],
      stock: 38,
      sku: 'NVI-MD-002',
      brand: 'Urban Form',
      tags: ['trousers', 'men'],
      featured: false,
      rating: 4.4,
      numReviews: 14,
    },
    {
      name: 'Midnight Leather Jacket',
      description: 'Jaacket leather ah oo modern slim cut — style iyo durability.',
      shortDescription: 'Leather jacket',
      price: 249.0,
      compareAtPrice: 320.0,
      category: menWear._id,
      images: [img('photo-1551028719-00167b16eac5')],
      stock: 22,
      sku: 'NVI-MD-003',
      brand: 'NVI Atelier',
      tags: ['jacket', 'leather', 'men'],
      featured: true,
      rating: 4.8,
      numReviews: 19,
    },

    // --- KABAHA DUMARKA ---
    {
      name: 'Women Heeled Sandals',
      description: 'Kabaha dumarka oo heels leh — elegant, comfortable padding.',
      shortDescription: 'Heeled sandals',
      price: 69.0,
      compareAtPrice: 95.0,
      category: womenShoes._id,
      images: [img('photo-1543163521-1bf539c55dd2')],
      stock: 30,
      sku: 'NVI-WS-001',
      brand: 'Belle',
      tags: ['shoes', 'heels', 'women'],
      featured: true,
      rating: 4.5,
      numReviews: 21,
    },
    {
      name: 'Women White Sneakers',
      description: 'Sneakers cad oo fudud — daily walk iyo casual style.',
      shortDescription: 'White sneakers',
      price: 79.0,
      compareAtPrice: 99.0,
      category: womenShoes._id,
      images: [img('photo-1560769629-975ec94e6a86')],
      stock: 45,
      sku: 'NVI-WS-002',
      brand: 'Stride',
      tags: ['sneakers', 'women'],
      featured: true,
      rating: 4.7,
      numReviews: 33,
    },

    // --- KABAHA RAGGA ---
    {
      name: 'Men Formal Leather Shoes',
      description: 'Kabo leather formal ah — shaqo, aroos, iyo munaasabadaha.',
      shortDescription: 'Formal leather shoes',
      price: 119.0,
      compareAtPrice: 149.0,
      category: menShoes._id,
      images: [img('photo-1614252238240-f2f9b6e8f4f0')],
      stock: 28,
      sku: 'NVI-MS-001',
      brand: 'Oxford',
      tags: ['shoes', 'formal', 'men'],
      featured: true,
      rating: 4.6,
      numReviews: 17,
    },
    {
      name: 'Urban Runner Sneakers',
      description: 'Sneakers rag oo lightweight — training iyo city walk.',
      shortDescription: 'Men sneakers',
      price: 119.0,
      compareAtPrice: 149.0,
      category: menShoes._id,
      images: [img('photo-1542291026-7eec264c27ff')],
      stock: 40,
      sku: 'NVI-MS-002',
      brand: 'Stride',
      tags: ['sneakers', 'men'],
      featured: true,
      rating: 4.6,
      numReviews: 31,
    },

    // --- CIYAALKA ---
    {
      name: 'Kids Soft Cotton Set',
      description: 'Dhar soft cotton ah oo carruurta — raaxo iyo midabyo midab leh.',
      shortDescription: 'Kids cotton set',
      price: 35.0,
      compareAtPrice: 49.0,
      category: kids._id,
      images: [img('photo-1519238263530-99bdd11df2ea')],
      stock: 60,
      sku: 'NVI-KD-001',
      brand: 'Little NVI',
      tags: ['kids', 'clothing'],
      featured: true,
      rating: 4.8,
      numReviews: 25,
    },
    {
      name: 'Kids Light Sneakers',
      description: 'Kabo fudud oo carruurta — comfortable insole iyo durable sole.',
      shortDescription: 'Kids sneakers',
      price: 42.0,
      compareAtPrice: 58.0,
      category: kids._id,
      images: [img('photo-1514989940723-8c1e1e3b2f5c')],
      stock: 48,
      sku: 'NVI-KD-002',
      brand: 'Little Step',
      tags: ['kids', 'shoes'],
      featured: false,
      rating: 4.5,
      numReviews: 12,
    },
    {
      name: 'Kids School Backpack',
      description: 'Backpack school ah oo lightweight — pockets badan iyo durable zip.',
      shortDescription: 'School backpack',
      price: 38.0,
      compareAtPrice: 52.0,
      category: kids._id,
      images: [img('photo-1553062407-98eeb64c6a62')],
      stock: 55,
      sku: 'NVI-KD-003',
      brand: 'CarryKids',
      tags: ['kids', 'bag'],
      featured: true,
      rating: 4.7,
      numReviews: 20,
    },

    // --- ELECTRONICS ---
    {
      name: 'Aura Wireless Headphones',
      description: 'Headphones wireless oo noise-cancelling — battery 30 saacadood.',
      shortDescription: 'Wireless headphones',
      price: 129.99,
      compareAtPrice: 179.99,
      category: electronics._id,
      images: [img('photo-1505740420928-5e560c06d30e')],
      stock: 45,
      sku: 'NVI-EL-001',
      brand: 'Aura',
      tags: ['headphones', 'electronics'],
      featured: true,
      rating: 4.7,
      numReviews: 24,
    },
    {
      name: 'Nexus Pro Smartphone',
      description: 'Smartphone OLED flagship — camera triple iyo battery strong.',
      shortDescription: 'Flagship smartphone',
      price: 699.0,
      compareAtPrice: 799.0,
      category: electronics._id,
      images: [img('photo-1511707171634-5f897ff02aa9')],
      stock: 28,
      sku: 'NVI-EL-002',
      brand: 'Nexus',
      tags: ['phone', 'electronics'],
      featured: true,
      rating: 4.8,
      numReviews: 56,
    },
    {
      name: 'SlimBook Ultrabook 14',
      description: 'Laptop fudud oo powerful — productivity iyo travel.',
      shortDescription: '14 inch ultrabook',
      price: 899.0,
      compareAtPrice: 1099.0,
      category: electronics._id,
      images: [img('photo-1496181133206-80ce9b88a853')],
      stock: 15,
      sku: 'NVI-EL-003',
      brand: 'SlimBook',
      tags: ['laptop', 'electronics'],
      featured: true,
      rating: 4.6,
      numReviews: 18,
    },
    {
      name: 'Pulse Smartwatch',
      description: 'Smartwatch health & GPS — heart rate tracking iyo always-on display.',
      shortDescription: 'Health smartwatch',
      price: 199.0,
      compareAtPrice: 249.0,
      category: electronics._id,
      images: [img('photo-1579586337278-3befd40fd17a')],
      stock: 33,
      sku: 'NVI-EL-004',
      brand: 'Pulse',
      tags: ['smartwatch', 'electronics'],
      featured: true,
      rating: 4.4,
      numReviews: 38,
    },

    // --- BEAUTY ---
    {
      name: 'Radiance Skincare Set',
      description: 'Set skincare 3-step: cleanser, serum, moisturizer.',
      shortDescription: '3-step skincare',
      price: 89.0,
      compareAtPrice: 120.0,
      category: beauty._id,
      images: [img('photo-1556228578-0d85b1a4d571')],
      stock: 50,
      sku: 'NVI-BT-001',
      brand: 'Radiance',
      tags: ['skincare', 'beauty'],
      featured: true,
      rating: 4.7,
      numReviews: 42,
    },
    {
      name: 'Velvet Rose Perfume',
      description: 'Perfume soft floral scent — long lasting bottle 50ml.',
      shortDescription: 'Rose perfume 50ml',
      price: 59.0,
      compareAtPrice: 79.0,
      category: beauty._id,
      images: [img('photo-1541643600914-78b084683601')],
      stock: 40,
      sku: 'NVI-BT-002',
      brand: 'Velvet',
      tags: ['perfume', 'beauty'],
      featured: false,
      rating: 4.5,
      numReviews: 15,
    },
  ];

  for (const p of products) {
    await Product.create(p);
  }

  await Coupon.create([
    {
      code: 'NVI10',
      description: '10% off your order',
      discountType: 'percentage',
      discountValue: 10,
      minPurchase: 50,
      maxDiscount: 50,
      usageLimit: 100,
      expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    },
    {
      code: 'WELCOME20',
      description: '$20 off orders over $100',
      discountType: 'fixed',
      discountValue: 20,
      minPurchase: 100,
      usageLimit: 200,
      expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    },
  ]);

  await Settings.create({
    siteName: 'NVI',
    tagline: 'Dukaanka Casriga ah — Shopping Departments',
    contactEmail: 'support@nvi.shop',
    contactPhone: '+252 61 000 0000',
    address: 'Mogadishu, Somalia',
    shippingFee: 5,
    freeShippingThreshold: 100,
    aboutText:
      'NVI waxay u habaysan tahay qaybo cad: Suudhka Ragga, Dharka Dumarka, Dharka Ragga, Kabaha, Ciyaalka, Electronics iyo Beauty.',
    banners: [
      {
        title: 'Shop by Department',
        subtitle: 'Suudhka Ragga · Dharka · Kabaha · Ciyaalka · Electronics',
        image: img('photo-1441986300917-64674bd600d8', 1400),
        link: '/categories',
        isActive: true,
      },
    ],
    socialLinks: {
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
    },
  });

  console.log('Seed complete with shopping departments!');
  console.log('Admin: admin@nvi.shop / admin123');
  console.log('Customer: customer@nvi.shop / customer123');
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
