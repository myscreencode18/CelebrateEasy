// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// dotenv.config({ path: '../.env' });

// const User = require('../models/User');
// const Vendor = require('../models/Vendor');
// const Bundle = require('../models/Bundle');
// const Review = require('../models/Review');

// const connectDB = async () => {
//   await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/celebrateeasy');
//   console.log('MongoDB connected for seeding');
// };

// const seedData = async () => {
//   await connectDB();

//   // Clear existing data
//   await User.deleteMany({});
//   await Vendor.deleteMany({});
//   await Bundle.deleteMany({});
//   await Review.deleteMany({});

//   // Create users
//   const adminUser = await User.create({
//     name: 'Admin User', email: 'admin@celebrateeasy.com', password: 'admin123', role: 'admin', city: 'Bhopal'
//   });

//   const vendorUsers = await User.insertMany([
//     { name: 'Priya Decorations', email: 'priya@vendor.com', password: 'vendor123', role: 'vendor', city: 'Bhopal' },
//     { name: 'Sweet Bakes', email: 'sweetbakes@vendor.com', password: 'vendor123', role: 'vendor', city: 'Bhopal' },
//     { name: 'Click Moments', email: 'click@vendor.com', password: 'vendor123', role: 'vendor', city: 'Bhopal' },
//     { name: 'DJ Rohan', email: 'djrohan@vendor.com', password: 'vendor123', role: 'vendor', city: 'Indore' },
//     { name: 'Magic Masti', email: 'magic@vendor.com', password: 'vendor123', role: 'vendor', city: 'Indore' },
//     { name: 'Yummy Caterers', email: 'yummy@vendor.com', password: 'vendor123', role: 'vendor', city: 'Jaipur' },
//     { name: 'Balloon World', email: 'balloon@vendor.com', password: 'vendor123', role: 'vendor', city: 'Bhopal' },
//     { name: 'Floral Fantasy', email: 'floral@vendor.com', password: 'vendor123', role: 'vendor', city: 'Indore' },
//   ]);

//   const customerUsers = await User.insertMany([
//     { name: 'Rahul Sharma', email: 'rahul@user.com', password: 'user123', role: 'customer', city: 'Bhopal' },
//     { name: 'Anjali Singh', email: 'anjali@user.com', password: 'user123', role: 'customer', city: 'Indore' },
//   ]);

//   // Create vendor profiles
//   const vendors = await Vendor.insertMany([
//     {
//       user: vendorUsers[0]._id,
//       businessName: 'Priya Balloon & Theme Decorations',
//       tagline: 'Creating magical moments for your special day',
//       description: 'We specialize in balloon decorations, theme setups, and complete party decor for birthdays, anniversaries, and all celebrations. 5+ years of experience with 500+ events done.',
//       category: 'decorator',
//       eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'kids_party'],
//       city: 'Bhopal',
//       area: 'MP Nagar',
//       phone: '+91 98765 43210',
//       whatsapp: '+91 98765 43210',
//       email: 'priya@decorator.com',
//       coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
//       images: [
//         'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
//         'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
//       ],
//       packages: [
//         { name: 'Starter Pack', description: 'Basic balloon decoration', price: 2500, includes: ['50 balloons', 'Happy Birthday banner', 'Basic backdrop'], isPopular: false },
//         { name: 'Theme Party', description: 'Complete themed decoration', price: 5000, includes: ['100 balloons', 'Theme backdrop', 'Table decor', 'Entry gate'], isPopular: true },
//         { name: 'Premium Setup', description: 'Luxury decoration package', price: 9500, includes: ['200 balloons', 'LED lighting', 'Photo booth props', 'Custom backdrop', 'Flower decor', 'Welcome gate'], isPopular: false },
//       ],
//       rating: 4.8, reviewCount: 47, completedEvents: 312,
//       priceRange: { min: 2500, max: 9500 },
//       isVerified: true, isFeatured: true, plan: 'premium',
//       tags: ['balloon', 'birthday', 'decoration', 'theme party', 'anniversary'],
//     },
//     {
//       user: vendorUsers[1]._id,
//       businessName: 'Sweet Bakes Custom Cakes',
//       tagline: 'Every celebration deserves a perfect cake',
//       description: 'Artisan custom cakes for all occasions. We bake fresh daily using premium ingredients. Specializing in fondant cakes, photo cakes, and themed cupcake towers.',
//       category: 'bakery',
//       eventTypes: ['birthday', 'anniversary', 'baby_shower', 'wedding', 'office_celebration'],
//       city: 'Bhopal',
//       area: 'Arera Colony',
//       phone: '+91 87654 32109',
//       whatsapp: '+91 87654 32109',
//       coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
//       images: ['https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800'],
//       packages: [
//         { name: '1 Kg Basic Cake', price: 800, includes: ['1 kg', 'Custom message', 'Basic design'], isPopular: false },
//         { name: '2 Kg Photo Cake', price: 1800, includes: ['2 kg', 'Photo print', 'Custom design', 'Box'], isPopular: true },
//         { name: 'Tiered Cake', price: 4500, includes: ['3 tier', 'Fondant decor', 'Custom theme', 'Delivery'], isPopular: false },
//       ],
//       rating: 4.6, reviewCount: 83, completedEvents: 640,
//       priceRange: { min: 800, max: 8000 },
//       isVerified: true, isFeatured: true, plan: 'premium',
//       tags: ['cake', 'custom cake', 'birthday cake', 'fondant', 'photo cake'],
//     },
//     {
//       user: vendorUsers[2]._id,
//       businessName: 'Click Moments Photography',
//       tagline: 'Capturing your precious moments forever',
//       description: 'Professional event photographers and videographers. We cover birthdays, anniversaries, baby showers, and all celebrations with a cinematic touch.',
//       category: 'photographer',
//       eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'office_celebration'],
//       city: 'Bhopal',
//       area: 'Shyamla Hills',
//       phone: '+91 76543 21098',
//       whatsapp: '+91 76543 21098',
//       coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800',
//       packages: [
//         { name: 'Basic Coverage', price: 3500, includes: ['2 hours', '100+ edited photos', 'Online gallery'], isPopular: false },
//         { name: 'Full Day', price: 7000, includes: ['6 hours', '300+ photos', '3 min reel', 'Album'], isPopular: true },
//         { name: 'Premium Cinematic', price: 15000, includes: ['Full day', '500+ photos', 'Cinematic film', 'Drone shots', 'Same day reel'], isPopular: false },
//       ],
//       rating: 4.9, reviewCount: 62, completedEvents: 180,
//       priceRange: { min: 3500, max: 15000 },
//       isVerified: true, isFeatured: false, plan: 'basic',
//       tags: ['photography', 'videography', 'birthday', 'events', 'reel'],
//     },
//     {
//       user: vendorUsers[3]._id,
//       businessName: 'DJ Rohan - Music & Entertainment',
//       tagline: 'Making your party unforgettable',
//       description: 'Professional DJ services for parties, corporate events, and celebrations. Latest sound system, LED dance floor, and 10+ years experience.',
//       category: 'musician',
//       eventTypes: ['birthday', 'anniversary', 'house_party', 'office_celebration'],
//       city: 'Indore',
//       area: 'Vijay Nagar',
//       phone: '+91 65432 10987',
//       whatsapp: '+91 65432 10987',
//       coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
//       packages: [
//         { name: '3 Hours Basic', price: 4000, includes: ['Sound system', 'DJ setup', '3 hours'], isPopular: false },
//         { name: '5 Hours Party', price: 7500, includes: ['Premium sound', 'LED lights', '5 hours', 'Fog machine'], isPopular: true },
//         { name: 'Full Night', price: 15000, includes: ['Pro setup', 'LED floor', 'All night', 'MC included'], isPopular: false },
//       ],
//       rating: 4.7, reviewCount: 38, completedEvents: 220,
//       priceRange: { min: 4000, max: 15000 },
//       isVerified: true, isFeatured: true, plan: 'premium',
//       tags: ['DJ', 'music', 'party', 'sound system', 'entertainment'],
//     },
//     {
//       user: vendorUsers[4]._id,
//       businessName: 'Magic Masti - Kids Entertainment',
//       tagline: 'Making kids smile with magic and fun',
//       description: 'Professional magician and entertainer for kids parties. Magic shows, puppet shows, face painting, and interactive games that kids absolutely love!',
//       category: 'magician',
//       eventTypes: ['birthday', 'kids_party'],
//       city: 'Indore',
//       area: 'Palasia',
//       phone: '+91 54321 09876',
//       whatsapp: '+91 54321 09876',
//       coverImage: 'https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=800',
//       packages: [
//         { name: 'Mini Show', price: 2000, includes: ['45 min show', 'Magic tricks', 'Balloon animals'], isPopular: false },
//         { name: 'Fun Package', price: 3500, includes: ['90 min', 'Magic show', 'Face painting', 'Puppet show'], isPopular: true },
//         { name: 'Grand Show', price: 6000, includes: ['2.5 hours', 'Full magic show', 'Games', 'Face painting', 'Return gifts for 10 kids'], isPopular: false },
//       ],
//       rating: 4.9, reviewCount: 94, completedEvents: 430,
//       priceRange: { min: 2000, max: 6000 },
//       isVerified: true, isFeatured: true, plan: 'premium',
//       tags: ['magician', 'kids party', 'entertainment', 'magic show', 'face painting'],
//     },
//     {
//       user: vendorUsers[5]._id,
//       businessName: 'Yummy Caterers',
//       tagline: 'Delicious food for every celebration',
//       description: 'Home-style and restaurant quality catering for small and medium events. Specializing in snacks, starters, main course, and desserts for 20-200 guests.',
//       category: 'caterer',
//       eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'office_celebration'],
//       city: 'Jaipur',
//       area: 'Malviya Nagar',
//       phone: '+91 43210 98765',
//       whatsapp: '+91 43210 98765',
//       coverImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800',
//       packages: [
//         { name: 'Snacks Pack (20 pax)', price: 3000, includes: ['5 snack items', 'Tea/Coffee', 'Serving staff'], isPopular: false },
//         { name: 'Party Platter (50 pax)', price: 9000, includes: ['Starters', 'Main course', 'Dessert', 'Staff', 'Crockery'], isPopular: true },
//         { name: 'Full Spread (100 pax)', price: 20000, includes: ['Complete menu', 'Live counters', 'Dessert table', 'Full staff'], isPopular: false },
//       ],
//       rating: 4.5, reviewCount: 56, completedEvents: 280,
//       priceRange: { min: 3000, max: 50000 },
//       isVerified: true, isFeatured: false, plan: 'basic',
//       tags: ['catering', 'food', 'party food', 'snacks', 'birthday food'],
//     },
//     {
//       user: vendorUsers[6]._id,
//       businessName: 'Balloon World',
//       tagline: 'Art with balloons - beyond imagination',
//       description: 'Specialized balloon artists creating stunning balloon sculptures, columns, arches, and room fillers. We also do balloon bouquets and surprise setups.',
//       category: 'balloon_artist',
//       eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'kids_party'],
//       city: 'Bhopal',
//       area: 'Kohefiza',
//       phone: '+91 32109 87654',
//       whatsapp: '+91 32109 87654',
//       coverImage: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800',
//       packages: [
//         { name: 'Balloon Arch', price: 1500, includes: ['1 arch', '100 balloons', 'Setup included'], isPopular: false },
//         { name: 'Room Surprise', price: 3000, includes: ['Room full of balloons', 'Bouquet', 'Banner'], isPopular: true },
//         { name: 'Complete Balloon Decor', price: 5500, includes: ['Arch + columns', 'Ceiling fill', 'Bouquets x5', 'Balloon backdrop'], isPopular: false },
//       ],
//       rating: 4.7, reviewCount: 71, completedEvents: 390,
//       priceRange: { min: 1500, max: 8000 },
//       isVerified: true, isFeatured: false, plan: 'basic',
//       tags: ['balloons', 'balloon art', 'arch', 'birthday', 'surprise'],
//     },
//     {
//       user: vendorUsers[7]._id,
//       businessName: 'Floral Fantasy',
//       tagline: 'Flowers that tell your story',
//       description: 'Fresh floral arrangements for all occasions. Centerpieces, bouquets, entrance decorations, and full venue floral decor.',
//       category: 'florist',
//       eventTypes: ['birthday', 'anniversary', 'wedding', 'baby_shower'],
//       city: 'Indore',
//       area: 'New Palasia',
//       phone: '+91 21098 76543',
//       whatsapp: '+91 21098 76543',
//       coverImage: 'https://images.unsplash.com/photo-1487530811576-3780be265b75?w=800',
//       packages: [
//         { name: 'Bouquet', price: 600, includes: ['50 stems', 'Custom wrapping', 'Free delivery'], isPopular: false },
//         { name: 'Table Centerpieces (5 tables)', price: 3500, includes: ['5 arrangements', 'Fresh flowers', 'Setup'], isPopular: true },
//         { name: 'Full Venue Floral', price: 12000, includes: ['Entrance arch', 'Stage decor', 'Table centerpieces x10', 'Bouquets'], isPopular: false },
//       ],
//       rating: 4.6, reviewCount: 29, completedEvents: 150,
//       priceRange: { min: 600, max: 20000 },
//       isVerified: false, isFeatured: false, plan: 'free',
//       tags: ['flowers', 'floral', 'bouquet', 'centerpiece', 'anniversary'],
//     },
//   ]);

//   // Create sample reviews
//   await Review.insertMany([
//     {
//       customer: customerUsers[0]._id,
//       vendor: vendors[0]._id,
//       rating: 5,
//       title: 'Absolutely stunning decoration!',
//       comment: 'Priya did an amazing job with my daughter\'s 5th birthday. The balloon decor was exactly as discussed. Highly recommend!',
//       eventType: 'birthday',
//       isVerified: true,
//     },
//     {
//       customer: customerUsers[1]._id,
//       vendor: vendors[0]._id,
//       rating: 5,
//       title: 'Perfect anniversary setup',
//       comment: 'We were blown away by the romantic setup. Very professional team, punctual, and great quality. Will definitely book again!',
//       eventType: 'anniversary',
//       isVerified: true,
//     },
//     {
//       customer: customerUsers[0]._id,
//       vendor: vendors[1]._id,
//       rating: 4,
//       title: 'Delicious and beautiful cake',
//       comment: 'The photo cake was exactly what we wanted. Tasted amazing too! Slight delay in delivery but overall great.',
//       eventType: 'birthday',
//       isVerified: true,
//     },
//   ]);

//   // Create bundles
//   await Bundle.insertMany([
//     {
//       name: 'Birthday Starter Bundle',
//       description: 'Everything you need for a perfect birthday party',
//       eventType: 'birthday',
//       coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
//       services: [
//         { vendorCategory: 'decorator', description: 'Balloon decoration with backdrop' },
//         { vendorCategory: 'bakery', description: '2kg custom cake' },
//         { vendorCategory: 'photographer', description: '2 hours photo coverage' },
//       ],
//       includes: ['Balloon decoration setup', '2kg custom birthday cake', '2 hours photography (100+ photos)', 'Party props & accessories', 'Banner & streamers'],
//       originalPrice: 9500,
//       discountedPrice: 7499,
//       discount: 21,
//       maxGuests: 30,
//       duration: '4-5 hours',
//       isActive: true, isFeatured: true, bookingCount: 47,
//     },
//     {
//       name: 'Kids Party Blast',
//       description: 'The ultimate kids party experience with entertainment & decor',
//       eventType: 'kids_party',
//       coverImage: 'https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=800',
//       services: [
//         { vendorCategory: 'decorator', description: 'Cartoon theme decoration' },
//         { vendorCategory: 'magician', description: '90 min magic & fun show' },
//         { vendorCategory: 'bakery', description: 'Custom theme cake' },
//       ],
//       includes: ['Cartoon theme decoration', '90 min magic + games show', 'Face painting', 'Custom theme cake (1.5kg)', 'Return gift bags (10 kids)', 'Party hats & props'],
//       originalPrice: 11000,
//       discountedPrice: 8999,
//       discount: 18,
//       maxGuests: 25,
//       duration: '3-4 hours',
//       isActive: true, isFeatured: true, bookingCount: 32,
//     },
//     {
//       name: 'Anniversary Romance Package',
//       description: 'Create unforgettable romantic memories',
//       eventType: 'anniversary',
//       coverImage: 'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=800',
//       services: [
//         { vendorCategory: 'decorator', description: 'Romantic rose & balloon setup' },
//         { vendorCategory: 'florist', description: 'Flower arrangement & bouquet' },
//         { vendorCategory: 'photographer', description: 'Couple photo session' },
//       ],
//       includes: ['Romantic balloon & rose decoration', 'Flower bouquet', '100 rose petals', 'Couple photo session (1 hour)', 'Scented candles & fairy lights', 'Personalized message board'],
//       originalPrice: 8000,
//       discountedPrice: 5999,
//       discount: 25,
//       maxGuests: 10,
//       duration: '2-3 hours',
//       isActive: true, isFeatured: false, bookingCount: 28,
//     },
//     {
//       name: 'Baby Shower Celebration',
//       description: 'A beautiful welcome for the little one',
//       eventType: 'baby_shower',
//       coverImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800',
//       services: [
//         { vendorCategory: 'decorator', description: 'Pastel theme decoration' },
//         { vendorCategory: 'bakery', description: 'Baby shower cake & cupcakes' },
//         { vendorCategory: 'photographer', description: 'Maternity & event photos' },
//       ],
//       includes: ['Pastel theme decoration', 'Baby shower cake (1.5kg)', '12 themed cupcakes', 'Photo coverage (2 hours)', 'Gender reveal props', 'Baby shower banner & props'],
//       originalPrice: 10000,
//       discountedPrice: 7999,
//       discount: 20,
//       maxGuests: 40,
//       duration: '4-5 hours',
//       isActive: true, isFeatured: false, bookingCount: 19,
//     },
//   ]);

//   console.log('✅ Database seeded successfully!');
//   console.log('👤 Admin: admin@celebrateeasy.com / admin123');
//   console.log('🛍️ Customer: rahul@user.com / user123');
//   console.log('🏪 Vendor: priya@vendor.com / vendor123');
//   process.exit(0);
// };

// seedData().catch(err => {
//   console.error('Seed failed:', err);
//   process.exit(1);
// });


/**
 * ============================================================
 *  CelebrateEasy — Full Database Seed / Dataset
 *  Run:  node config/seed.js
 * ============================================================
 *
 *  Creates:
 *   - 1  admin user
 *   - 20 vendor users  (across 5 cities)
 *   - 15 customer users
 *   - 26 vendor profiles (all categories + 2 new cities)
 *   - 64 reviews
 *   - 21 bookings
 *   - 10 bundles
 * ============================================================
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const User    = require('../models/User');
const Vendor  = require('../models/Vendor');
const Bundle  = require('../models/Bundle');
const Review  = require('../models/Review');
const Booking = require('../models/Booking');

// ─── helpers ────────────────────────────────────────────────
const pick  = (arr) => arr[Math.floor(Math.random() * arr.length)];
const range = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

async function connect() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/celebrateeasy');
  console.log('✅  MongoDB connected');
}

// ============================================================
//  RAW DATA TABLES
// ============================================================

// ─── 1. USERS ───────────────────────────────────────────────
const RAW_CUSTOMERS = [
  { name: 'Rahul Sharma',    email: 'rahul@user.com',    phone: '+91 98001 11001', city: 'Bhopal'    },
  { name: 'Anjali Singh',    email: 'anjali@user.com',   phone: '+91 98001 11002', city: 'Indore'    },
  { name: 'Priyanka Gupta',  email: 'priyanka@user.com', phone: '+91 98001 11003', city: 'Jaipur'    },
  { name: 'Vikram Yadav',    email: 'vikram@user.com',   phone: '+91 98001 11004', city: 'Bhopal'    },
  { name: 'Sneha Mehta',     email: 'sneha@user.com',    phone: '+91 98001 11005', city: 'Delhi'     },
  { name: 'Arjun Nair',      email: 'arjun@user.com',    phone: '+91 98001 11006', city: 'Mumbai'    },
  { name: 'Kavya Reddy',     email: 'kavya@user.com',    phone: '+91 98001 11007', city: 'Hyderabad' },
  { name: 'Rohit Joshi',     email: 'rohit@user.com',    phone: '+91 98001 11008', city: 'Indore'    },
  { name: 'Meera Patel',     email: 'meera@user.com',    phone: '+91 98001 11009', city: 'Jaipur'    },
  { name: 'Ankit Dubey',     email: 'ankit@user.com',    phone: '+91 98001 11010', city: 'Bhopal'    },
  { name: 'Pooja Saxena',    email: 'pooja@user.com',    phone: '+91 98001 11011', city: 'Delhi'     },
  { name: 'Suresh Kumar',    email: 'suresh@user.com',   phone: '+91 98001 11012', city: 'Mumbai'    },
  { name: 'Nisha Kapoor',    email: 'nisha@user.com',    phone: '+91 98001 11013', city: 'Jaipur'    },
  { name: 'Deepak Tiwari',   email: 'deepak@user.com',   phone: '+91 98001 11014', city: 'Indore'    },
  { name: 'Ritu Verma',      email: 'ritu@user.com',     phone: '+91 98001 11015', city: 'Bhopal'    },
];

const RAW_VENDOR_USERS = [
  // --- Bhopal (6 vendors) ---
  { name: 'Priya Shukla',       email: 'priya@vendor.com',       phone: '+91 97001 21001', city: 'Bhopal' },
  { name: 'Sweet Bakes Owner',  email: 'sweetbakes@vendor.com',  phone: '+91 97001 21002', city: 'Bhopal' },
  { name: 'ShutterStop Studio', email: 'shutter@vendor.com',     phone: '+91 97001 21003', city: 'Bhopal' },
  { name: 'Balloon Wala Bhopal',email: 'balloonbhopal@vendor.com',phone: '+91 97001 21004', city: 'Bhopal' },
  { name: 'Spice Trail Caterers',email:'spicetrail@vendor.com',  phone: '+91 97001 21005', city: 'Bhopal' },
  { name: 'Petal & Bloom',      email: 'petals@vendor.com',      phone: '+91 97001 21006', city: 'Bhopal' },

  // --- Indore (4 vendors) ---
  { name: 'DJ Rohan Malviya',   email: 'djrohan@vendor.com',     phone: '+91 97001 21007', city: 'Indore' },
  { name: 'Magic Masti Indore', email: 'magicmasti@vendor.com',  phone: '+91 97001 21008', city: 'Indore' },
  { name: 'FrameWorks Photo',   email: 'frameworks@vendor.com',  phone: '+91 97001 21009', city: 'Indore' },
  { name: 'Floral Fantasy',     email: 'floralfantasy@vendor.com',phone: '+91 97001 21010', city: 'Indore' },

  // --- Jaipur (4 vendors) ---
  { name: 'Rangoli Decorators', email: 'rangoli@vendor.com',     phone: '+91 97001 21011', city: 'Jaipur' },
  { name: 'Pink City Bakes',    email: 'pinkcitybakes@vendor.com',phone: '+91 97001 21012', city: 'Jaipur' },
  { name: 'Yummy Caterers',     email: 'yummy@vendor.com',       phone: '+91 97001 21013', city: 'Jaipur' },
  { name: 'Moments Captured',   email: 'moments@vendor.com',     phone: '+91 97001 21014', city: 'Jaipur' },

  // --- Delhi (3 vendors) ---
  { name: 'Dilli Dhamaka Decor',email: 'dilli@vendor.com',       phone: '+91 97001 21015', city: 'Delhi'  },
  { name: 'Capital Cakes',      email: 'capitalcakes@vendor.com',phone: '+91 97001 21016', city: 'Delhi'  },
  { name: 'Metro DJ Services',  email: 'metrodj@vendor.com',     phone: '+91 97001 21017', city: 'Delhi'  },

  // --- Mumbai (3 vendors) ---
  { name: 'Party Hub Mumbai',   email: 'partyhub@vendor.com',    phone: '+91 97001 21018', city: 'Mumbai' },
  { name: 'Marine Drive Events',email: 'marinedrive@vendor.com', phone: '+91 97001 21019', city: 'Mumbai' },
  { name: 'Bombay Bakes Co.',   email: 'bombaybakes@vendor.com', phone: '+91 97001 21020', city: 'Mumbai' },
  // --- Pune (3 vendors) ---
  { name: 'Decor Dreams Pune',       email: 'decordreams@vendor.com',      phone: '+91 97001 21021', city: 'Pune'      },
  { name: 'Cake Canvas Pune',        email: 'cakecanvas@vendor.com',       phone: '+91 97001 21022', city: 'Pune'      },
  { name: 'Fun Zone Entertainers',   email: 'funzone@vendor.com',          phone: '+91 97001 21023', city: 'Pune'      },

  // --- Hyderabad (3 vendors) ---
  { name: 'Nawabi Decorators',       email: 'nawabi@vendor.com',           phone: '+91 97001 21024', city: 'Hyderabad' },
  { name: 'Biryani Beats Catering',  email: 'biryanibeats@vendor.com',     phone: '+91 97001 21025', city: 'Hyderabad' },
  { name: 'Charminar Clicks',        email: 'charminarphotos@vendor.com',  phone: '+91 97001 21026', city: 'Hyderabad' },
];

// ─── 2. VENDOR PROFILES ─────────────────────────────────────
// Note: `userIndex` maps to position in RAW_VENDOR_USERS array (0-based)

const RAW_VENDORS = [

  // ── BHOPAL ──────────────────────────────────────────────
  {
    userIndex: 0,
    businessName: 'Priya Balloon & Theme Decorations',
    tagline: 'Creating magical moments, one balloon at a time',
    description: 'We are Bhopal\'s most loved decoration studio with 6+ years of experience. Specialising in birthday, anniversary, and baby shower decor. Our team of 8 trained decorators can handle events from intimate home setups to hall celebrations. We use premium-quality balloons, LED lights, and customised backdrops.',
    category: 'decorator',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'kids_party'],
    city: 'Bhopal',
    area: 'MP Nagar',
    address: 'Shop 12, Sargam Complex, Zone-1, MP Nagar, Bhopal - 462011',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    email: 'priya@decorations.in',
    coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80',
    ],
    packages: [
      {
        name: 'Starter Balloon Pack',
        description: 'Perfect for intimate home birthday parties',
        price: 2500,
        includes: ['50 latex balloons', 'Happy Birthday foil banner', 'Basic backdrop (6×4 ft)', 'Setup & takedown'],
        duration: '2–3 hrs setup',
        isPopular: false,
      },
      {
        name: 'Theme Party Package',
        description: 'Complete themed decoration for hall/home',
        price: 5500,
        includes: ['100 balloons (chrome/metallic)', 'Theme backdrop (8×6 ft)', 'Table centre decor', 'Welcome gate arch', 'LED fairy lights', 'Setup & takedown'],
        duration: '3–4 hrs setup',
        isPopular: true,
      },
      {
        name: 'Premium Grand Setup',
        description: 'Luxury decoration for large celebrations',
        price: 11000,
        includes: ['200+ balloons', 'Custom printed backdrop', 'Balloon pillars ×4', 'Flower wall section', 'LED mood lighting', 'Photo booth props', 'Fog machine', 'Setup & cleanup'],
        duration: '4–5 hrs setup',
        isPopular: false,
      },
    ],
    rating: 4.8,
    reviewCount: 54,
    completedEvents: 340,
    priceRange: { min: 2500, max: 12000 },
    isVerified: true,
    isFeatured: true,
    plan: 'premium',
    tags: ['balloon decoration', 'birthday decor', 'theme party', 'anniversary setup', 'bhopal decorator'],
    socialLinks: { instagram: 'priya_decor_bhopal', facebook: 'PriyaDecorBhopal' },
  },

  {
    userIndex: 1,
    businessName: 'Sweet Bakes Custom Cakes',
    tagline: 'Every celebration deserves a cake that tells your story',
    description: 'Artisan custom cakes crafted fresh daily using premium imported ingredients. We specialise in fondant sculptures, photo-print cakes, macaroon towers, and tiered wedding cakes. All products are 100% eggless on request. Free delivery within 10 km of Arera Colony.',
    category: 'bakery',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'office_celebration', 'wedding'],
    city: 'Bhopal',
    area: 'Arera Colony',
    address: 'D-12, Sector E, Arera Colony, Bhopal - 462016',
    phone: '+91 87654 32100',
    whatsapp: '+91 87654 32100',
    email: 'hello@sweetbakes.in',
    coverImage: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80',
    ],
    packages: [
      {
        name: '1 Kg Basic Custom Cake',
        description: 'Single-tier flavour cake with custom message',
        price: 900,
        includes: ['1 kg cake', 'Custom message piping', 'Basic fondant decor', 'Cake box'],
        duration: 'Ready in 24 hrs',
        isPopular: false,
      },
      {
        name: '2 Kg Photo Print Cake',
        description: 'Edible photo print on premium cream cake',
        price: 1900,
        includes: ['2 kg cake', 'Edible photo print', 'Custom colour theme', 'Premium box', 'Free delivery'],
        duration: 'Ready in 24 hrs',
        isPopular: true,
      },
      {
        name: '3-Tier Fondant Masterpiece',
        description: 'Handcrafted 3-tier fondant cake for big occasions',
        price: 5500,
        includes: ['3 tier (5+3+1.5 kg)', 'Full fondant art', 'Custom figurines', 'Flower accents', 'Premium box', 'Free delivery'],
        duration: 'Ready in 48 hrs',
        isPopular: false,
      },
      {
        name: 'Cupcake Tower (24 pcs)',
        description: 'Designer cupcakes on a 3-tier display stand',
        price: 2200,
        includes: ['24 cupcakes', 'Fondant toppers', '3-tier display stand', 'Custom theme'],
        duration: 'Ready in 24 hrs',
        isPopular: false,
      },
    ],
    rating: 4.7,
    reviewCount: 92,
    completedEvents: 720,
    priceRange: { min: 900, max: 9000 },
    isVerified: true,
    isFeatured: true,
    plan: 'premium',
    tags: ['custom cake', 'birthday cake', 'fondant cake', 'photo cake', 'eggless cake', 'bhopal bakery'],
    socialLinks: { instagram: 'sweetbakes_bhopal', facebook: 'SweetBakesBhopal' },
  },

  {
    userIndex: 2,
    businessName: 'ShutterStop Photography',
    tagline: 'Your moments, frozen in frames forever',
    description: 'Professional event photographers and videographers based in Bhopal since 2017. We shoot birthdays, anniversaries, baby showers, and corporate events with a cinematic approach. Deliverables include online gallery, same-day reels, and printed albums. Drone coverage available on request.',
    category: 'photographer',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'office_celebration'],
    city: 'Bhopal',
    area: 'Shyamla Hills',
    address: 'Studio 4, Sundarvan Complex, Shyamla Hills, Bhopal - 462013',
    phone: '+91 76543 21090',
    whatsapp: '+91 76543 21090',
    email: 'book@shutterstop.in',
    coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
      'https://images.unsplash.com/photo-1556103255-4443dbae8e5a?w=800&q=80',
    ],
    packages: [
      {
        name: 'Quick Coverage (2 hrs)',
        description: 'Ideal for small birthday parties & cake-cutting moments',
        price: 3500,
        includes: ['2-hour shoot', '150+ edited photos', 'Private online gallery', '7-day delivery'],
        duration: '2 hours',
        isPopular: false,
      },
      {
        name: 'Full Event Package',
        description: 'Complete event coverage with short reel',
        price: 7500,
        includes: ['5-hour shoot', '300+ edited photos', '3-min highlight reel', 'Printed album (20 pages)', 'Online gallery', '5-day delivery'],
        duration: '5 hours',
        isPopular: true,
      },
      {
        name: 'Premium Cinematic',
        description: 'Luxury full-day coverage with drone shots',
        price: 16000,
        includes: ['Full-day shoot (8 hrs)', '500+ edited photos', 'Cinematic film (8 min)', 'Drone shots (30 min)', 'Same-day reel', 'Coffee table album', '3-day delivery'],
        duration: '8 hours',
        isPopular: false,
      },
    ],
    rating: 4.9,
    reviewCount: 67,
    completedEvents: 210,
    priceRange: { min: 3500, max: 18000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['photographer', 'event photography', 'birthday shoot', 'videography', 'reel', 'bhopal photographer'],
    socialLinks: { instagram: 'shutterstop_bhopal' },
  },

  {
    userIndex: 3,
    businessName: 'Balloon World Bhopal',
    tagline: 'Art that floats — balloon sculptures beyond imagination',
    description: 'Dedicated balloon artists creating stunning balloon columns, arches, ceiling fills, and surprise room setups. We are the only balloon-specialised studio in Bhopal with certified NABAS-trained artists. Ideal for children\'s parties, gender reveals, and surprise setups.',
    category: 'balloon_artist',
    eventTypes: ['birthday', 'baby_shower', 'house_party', 'kids_party', 'anniversary'],
    city: 'Bhopal',
    area: 'Kohefiza',
    address: '17, New Market Road, Kohefiza, Bhopal - 462001',
    phone: '+91 65432 10980',
    whatsapp: '+91 65432 10980',
    email: 'info@balloonworld.in',
    coverImage: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80',
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    ],
    packages: [
      {
        name: 'Balloon Arch',
        description: 'Classic balloon arch for entry or stage',
        price: 1800,
        includes: ['6-ft organic arch', '120 balloons', 'Custom colour combo', 'Setup & removal'],
        duration: '1 hr setup',
        isPopular: false,
      },
      {
        name: 'Room Surprise Setup',
        description: 'Fill a room with balloons for a surprise reveal',
        price: 3200,
        includes: ['Room balloon fill (300+)', 'Foil bouquets ×3', 'Personalised Happy Birthday board', 'Ceiling streamers', 'Setup'],
        duration: '1.5 hrs setup',
        isPopular: true,
      },
      {
        name: 'Complete Balloon Decor',
        description: 'Full venue balloon art package',
        price: 6500,
        includes: ['Grand arch at entrance', '4 balloon columns', 'Ceiling cluster fill', 'Balloon backdrop wall', 'Foil bouquets ×8', 'Balloon table centrepieces ×5'],
        duration: '3–4 hrs setup',
        isPopular: false,
      },
    ],
    rating: 4.6,
    reviewCount: 78,
    completedEvents: 415,
    priceRange: { min: 1800, max: 9000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['balloon artist', 'balloon arch', 'room surprise', 'ceiling balloons', 'gender reveal', 'bhopal balloons'],
    socialLinks: { instagram: 'balloonworld_bhopal' },
  },

  {
    userIndex: 4,
    businessName: 'Spice Trail Caterers',
    tagline: 'Home-cooked warmth served at your celebration',
    description: 'Specialised home-style and restaurant-grade catering for small to medium events (20–300 guests). We cover North Indian, South Indian, Chinese, and continental menus. All food is freshly prepared at the venue. Hygienic equipment, uniformed staff, and crockery included in premium plans.',
    category: 'caterer',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'office_celebration'],
    city: 'Bhopal',
    area: 'Govindpura',
    address: '88-B, Industrial Area, Govindpura, Bhopal - 462023',
    phone: '+91 54321 09870',
    whatsapp: '+91 54321 09870',
    email: 'spicetrail@catering.co.in',
    coverImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80',
    ],
    packages: [
      {
        name: 'Snack Pack (20 pax)',
        description: 'Finger food and light snacks for small gatherings',
        price: 3500,
        includes: ['5 snack items', 'Cold drinks', 'Paper plates & napkins', '2 service staff'],
        duration: '2 hrs service',
        isPopular: false,
      },
      {
        name: 'Party Spread (50 pax)',
        description: 'Full meal package for mid-size parties',
        price: 11000,
        includes: ['3 starters', '4 main course items', '2 breads', 'Rice', 'Dessert', 'Soft drinks', 'Full crockery & cutlery', '4 serving staff'],
        duration: '3–4 hrs service',
        isPopular: true,
      },
      {
        name: 'Grand Feast (100 pax)',
        description: 'Premium catering for large events',
        price: 24000,
        includes: ['Live starters counter', '6 main course items', 'Dal + rice + 3 breads', 'Dessert counter', 'Mocktail station', 'Full crockery', '8 uniformed staff'],
        duration: '5–6 hrs service',
        isPopular: false,
      },
    ],
    rating: 4.5,
    reviewCount: 43,
    completedEvents: 185,
    priceRange: { min: 3500, max: 60000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['catering', 'party food', 'home style food', 'snacks', 'north indian catering', 'bhopal caterer'],
    socialLinks: {},
  },

  {
    userIndex: 5,
    businessName: 'Petal & Bloom Florals',
    tagline: 'Where every flower tells a love story',
    description: 'Bhopal\'s premium floral design studio crafting fresh arrangements, bouquets, garlands, and full venue floral décor. We source flowers daily from Pune and Delhi flower markets. Specialised in rose walls, hanging installations, and table centrepieces for intimate celebrations.',
    category: 'florist',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'wedding'],
    city: 'Bhopal',
    area: 'New Market',
    address: 'Shop 3, Laxmi Market, New Market, Bhopal - 462003',
    phone: '+91 43210 98760',
    whatsapp: '+91 43210 98760',
    email: 'petalandbloom@flowers.in',
    coverImage: 'https://images.unsplash.com/photo-1487530811576-3780be265b75?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1487530811576-3780be265b75?w=800&q=80',
    ],
    packages: [
      {
        name: 'Classic Bouquet',
        description: 'Hand-tied fresh flower bouquet',
        price: 700,
        includes: ['60 stems (roses/lilies/mixed)', 'Custom wrapping', 'Greeting card', 'Same-day delivery'],
        duration: 'Same day',
        isPopular: false,
      },
      {
        name: 'Centrepiece Collection (6 tables)',
        description: 'Fresh flower table arrangements for your event',
        price: 4200,
        includes: ['6 table arrangements', 'Fresh seasonal flowers', 'Vases included', 'Setup at venue'],
        duration: '2 hrs setup',
        isPopular: true,
      },
      {
        name: 'Full Venue Floral Décor',
        description: 'Head-to-toe floral transformation for the venue',
        price: 14000,
        includes: ['Floral entrance arch', 'Stage/backdrop arrangement', '10 table centrepieces', '3 rose bouquets', 'Hanging floral chandelier', 'Aisle/pathway petals', 'Setup & strike'],
        duration: '4–5 hrs setup',
        isPopular: false,
      },
    ],
    rating: 4.6,
    reviewCount: 31,
    completedEvents: 160,
    priceRange: { min: 700, max: 22000 },
    isVerified: false,
    isFeatured: false,
    plan: 'free',
    tags: ['florist', 'flowers', 'bouquet', 'floral decor', 'rose wall', 'centrepiece', 'bhopal florist'],
    socialLinks: { instagram: 'petal_bloom_bhopal' },
  },

  // ── INDORE ──────────────────────────────────────────────
  {
    userIndex: 6,
    businessName: 'DJ Rohan — Sound & Light',
    tagline: 'Where the music never stops and memories never fade',
    description: 'Indore\'s premier DJ and sound/light setup provider with 10+ years of experience across 800+ events. We carry JBL/Bose professional sound systems, intelligent LED lighting rigs, smoke/fog machines, and laser shows. Available for house parties, corporate dos, and special milestones.',
    category: 'musician',
    eventTypes: ['birthday', 'anniversary', 'house_party', 'office_celebration', 'wedding'],
    city: 'Indore',
    area: 'Vijay Nagar',
    address: 'Plot 18, Scheme 94, Vijay Nagar, Indore - 452010',
    phone: '+91 98765 00011',
    whatsapp: '+91 98765 00011',
    email: 'djrohan@soundlight.in',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    ],
    packages: [
      {
        name: '3-Hour Party Set',
        description: 'Standard DJ setup with basic lighting',
        price: 4500,
        includes: ['Professional sound system', 'DJ setup + mixer', 'Basic LED lighting', '3 hours', 'All genres'],
        duration: '3 hours',
        isPopular: false,
      },
      {
        name: '5-Hour Premium Party',
        description: 'Full sound + lighting + effects package',
        price: 8500,
        includes: ['Pro JBL/Bose sound', 'Intelligent LED rig', 'Fog/smoke machine', 'Laser lights', '5 hours', 'MC on request'],
        duration: '5 hours',
        isPopular: true,
      },
      {
        name: 'Full Night Bash',
        description: 'All-night premium entertainment setup',
        price: 16000,
        includes: ['Top-tier sound system', 'Full LED dance floor', 'Laser + fog', 'Live mix DJ', 'MC included', 'Unlimited hours (till 1 AM)'],
        duration: 'Full night',
        isPopular: false,
      },
    ],
    rating: 4.7,
    reviewCount: 44,
    completedEvents: 250,
    priceRange: { min: 4500, max: 20000 },
    isVerified: true,
    isFeatured: true,
    plan: 'premium',
    tags: ['DJ', 'sound system', 'music', 'party', 'LED lighting', 'indore DJ'],
    socialLinks: { instagram: 'dj_rohan_indore', facebook: 'DJRohanIndore' },
  },

  {
    userIndex: 7,
    businessName: 'Magic Masti — Kids Entertainment',
    tagline: 'Turning ordinary parties into extraordinary adventures',
    description: 'Certified magician and children\'s entertainer serving Indore and surrounding areas since 2014. We offer magic shows, puppet theatre, face painting, balloon twisting, and interactive party games. Trusted by schools, malls, and 1000+ private birthday parties. All acts are fully child-safe and age-appropriate.',
    category: 'magician',
    eventTypes: ['birthday', 'kids_party'],
    city: 'Indore',
    area: 'Palasia',
    address: '22, Nanda Nagar Scheme, Palasia, Indore - 452001',
    phone: '+91 87654 00011',
    whatsapp: '+91 87654 00011',
    email: 'show@magicmasti.in',
    coverImage: 'https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=800&q=80',
    ],
    packages: [
      {
        name: 'Mini Magic Show (45 min)',
        description: 'Quick magic show for smaller gatherings',
        price: 2200,
        includes: ['45-min magic show', '10+ magic tricks', 'Balloon animals for all kids', 'Audience participation'],
        duration: '45 minutes',
        isPopular: false,
      },
      {
        name: 'Fun Fiesta Package',
        description: 'Magic + games + face painting combo',
        price: 4000,
        includes: ['90-min magic show', 'Face painting (all guests)', 'Puppet show', 'Party games with prizes', 'Balloon twisting'],
        duration: '2 hours',
        isPopular: true,
      },
      {
        name: 'Grand Entertainment Show',
        description: 'Ultimate birthday entertainment experience',
        price: 7000,
        includes: ['2.5-hr full magic show', 'Illusion acts', 'Puppet theatre', 'Face painting', 'Return gift kits (15 kids)', 'Balloon sculptures', 'Photo opportunities'],
        duration: '2.5 hours',
        isPopular: false,
      },
    ],
    rating: 4.9,
    reviewCount: 101,
    completedEvents: 480,
    priceRange: { min: 2200, max: 8000 },
    isVerified: true,
    isFeatured: true,
    plan: 'premium',
    tags: ['magician', 'kids party', 'magic show', 'face painting', 'entertainer', 'children birthday', 'indore entertainer'],
    socialLinks: { instagram: 'magic_masti_indore', facebook: 'MagicMastiIndore' },
  },

  {
    userIndex: 8,
    businessName: 'FrameWorks Photography Studio',
    tagline: 'Real emotions. Real stories. Real memories.',
    description: 'Candid and cinematic photography studio in Indore specialising in social events and milestone celebrations. We believe in storytelling through photography — capturing unscripted, emotion-filled moments. Our team uses Sony Alpha professional bodies and Carl Zeiss lenses.',
    category: 'photographer',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party'],
    city: 'Indore',
    area: 'Vijay Nagar',
    address: 'Studio 7, AB Road, Vijay Nagar, Indore - 452010',
    phone: '+91 76543 00011',
    whatsapp: '+91 76543 00011',
    email: 'book@frameworks.studio',
    coverImage: 'https://images.unsplash.com/photo-1556103255-4443dbae8e5a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556103255-4443dbae8e5a?w=800&q=80',
    ],
    packages: [
      {
        name: 'Moments Package (3 hrs)',
        description: 'Candid event coverage for intimate parties',
        price: 4000,
        includes: ['3-hour candid shoot', '200+ edited photos', 'Online album', '7-day delivery'],
        duration: '3 hours',
        isPopular: false,
      },
      {
        name: 'Story Package (Full Day)',
        description: 'Full-day storytelling coverage with video',
        price: 9000,
        includes: ['Full-day shoot (7 hrs)', '400+ edited photos', '5-min cinematic video', 'Premium photo book', '4-day delivery'],
        duration: '7 hours',
        isPopular: true,
      },
    ],
    rating: 4.8,
    reviewCount: 55,
    completedEvents: 195,
    priceRange: { min: 4000, max: 14000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['candid photography', 'event photographer', 'birthday photography', 'indore photographer', 'videography'],
    socialLinks: { instagram: 'frameworks_studio_indore' },
  },

  {
    userIndex: 9,
    businessName: 'Floral Fantasy Indore',
    tagline: 'Fresh blooms crafted with love for every occasion',
    description: 'Indore\'s go-to floral boutique for fresh and preserved flower arrangements. We specialise in long-lasting preserved flower boxes, dried flower decor, and fresh floral setups for intimate celebrations. Nationwide courier available for preserved arrangements.',
    category: 'florist',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'wedding'],
    city: 'Indore',
    area: 'New Palasia',
    address: '14, Annapurna Road, New Palasia, Indore - 452001',
    phone: '+91 65432 00011',
    whatsapp: '+91 65432 00011',
    email: 'floralfantasy@blooms.in',
    coverImage: 'https://images.unsplash.com/photo-1487530811576-3780be265b75?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Fresh Bouquet',
        description: 'Hand-tied fresh seasonal bouquet',
        price: 650,
        includes: ['50 stems', 'Custom colour theme', 'Ribbon wrap', 'Message card'],
        duration: 'Same day',
        isPopular: false,
      },
      {
        name: 'Preserved Rose Box',
        description: 'Luxury preserved roses that last 12 months',
        price: 2200,
        includes: ['12 preserved roses', 'Premium gift box', 'Ribbon & bow', 'Gift message card'],
        duration: 'Ship in 2 days',
        isPopular: true,
      },
      {
        name: 'Event Floral Décor',
        description: 'Fresh flower venue decoration',
        price: 8000,
        includes: ['8 table centrepieces', 'Entrance flower arch', '2 bouquets', 'Petal carpet', 'Setup at venue'],
        duration: '3 hrs setup',
        isPopular: false,
      },
    ],
    rating: 4.5,
    reviewCount: 28,
    completedEvents: 140,
    priceRange: { min: 650, max: 18000 },
    isVerified: false,
    isFeatured: false,
    plan: 'free',
    tags: ['florist', 'preserved flowers', 'fresh bouquet', 'rose box', 'indore florist', 'anniversary flowers'],
    socialLinks: { instagram: 'floral_fantasy_indore' },
  },

  // ── JAIPUR ──────────────────────────────────────────────
  {
    userIndex: 10,
    businessName: 'Rangoli Decorators',
    tagline: 'Rajasthani royalty meets modern celebration',
    description: 'Jaipur\'s most trusted event decorator blending Rajasthani traditional elements with contemporary party aesthetics. We specialise in floral rangoli entries, marigold garland drapes, and desert-inspired decor. Also expert in modern minimal and pastel setups.',
    category: 'decorator',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'wedding'],
    city: 'Jaipur',
    area: 'Malviya Nagar',
    address: 'C-22, Mahima Mall Road, Malviya Nagar, Jaipur - 302017',
    phone: '+91 98765 11001',
    whatsapp: '+91 98765 11001',
    email: 'decor@rangoli.in',
    coverImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80',
    ],
    packages: [
      {
        name: 'Rangoli Entry Decor',
        description: 'Traditional floral rangoli and marigold entry',
        price: 3000,
        includes: ['Marigold garland draping', 'Floral rangoli (6×6 ft)', 'Diya arrangement', 'Welcome sign board'],
        duration: '2 hrs setup',
        isPopular: false,
      },
      {
        name: 'Royal Jaipur Theme',
        description: 'Rajasthani-inspired full venue decoration',
        price: 9000,
        includes: ['Marigold & rose décor', 'Royal backdrop with mirror work', 'Lantern arrangements', 'Table centrepieces ×8', 'Entry arch', 'LED candles'],
        duration: '4–5 hrs setup',
        isPopular: true,
      },
      {
        name: 'Modern Minimal Package',
        description: 'Clean, contemporary decor for sophisticated events',
        price: 6500,
        includes: ['Pastel balloon backdrop', 'Geometric decor elements', 'Neon sign board', 'Minimal table decor', 'Fairy light canopy'],
        duration: '3–4 hrs setup',
        isPopular: false,
      },
    ],
    rating: 4.7,
    reviewCount: 49,
    completedEvents: 275,
    priceRange: { min: 3000, max: 14000 },
    isVerified: true,
    isFeatured: true,
    plan: 'premium',
    tags: ['jaipur decorator', 'rajasthani decor', 'marigold decor', 'birthday decorator', 'anniversary decor'],
    socialLinks: { instagram: 'rangoli_decor_jaipur', facebook: 'RangoliDecoratorsJaipur' },
  },

  {
    userIndex: 11,
    businessName: 'Pink City Bakes',
    tagline: 'Cakes as vibrant as Jaipur itself',
    description: 'Premium custom cake studio in Jaipur\'s heart. Known for hand-painted cakes, geode cakes, mirror glaze finishes, and Rajasthani motif cakes. We also do elaborate dessert tables, macaron towers, and cake-pop bouquets. Free delivery in Jaipur city limits.',
    category: 'bakery',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'office_celebration', 'wedding'],
    city: 'Jaipur',
    area: 'C-Scheme',
    address: '10, Prithviraj Road, C-Scheme, Jaipur - 302001',
    phone: '+91 87654 11001',
    whatsapp: '+91 87654 11001',
    email: 'orders@pinkcitybakes.com',
    coverImage: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80',
    ],
    packages: [
      {
        name: 'Designer Cream Cake',
        description: '1 kg buttercream designer cake',
        price: 1100,
        includes: ['1 kg cake', 'Buttercream art', 'Custom theme', 'Candles included'],
        duration: 'Ready in 24 hrs',
        isPopular: false,
      },
      {
        name: 'Geode / Mirror Glaze Cake',
        description: 'Signature showstopper specialty cakes',
        price: 3500,
        includes: ['1.5 kg geode or mirror glaze cake', 'Crystal/edible drip art', 'Custom flavour', 'Luxury box'],
        duration: 'Ready in 48 hrs',
        isPopular: true,
      },
      {
        name: 'Dessert Table Setup',
        description: 'Complete styled dessert table for events',
        price: 7500,
        includes: ['2 kg centrepiece cake', '24 cupcakes', '12 macarons', '20 cake pops', 'Styled display', 'Balloons & props'],
        duration: 'Setup 3 hrs before event',
        isPopular: false,
      },
    ],
    rating: 4.8,
    reviewCount: 63,
    completedEvents: 510,
    priceRange: { min: 1100, max: 12000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['jaipur bakery', 'custom cake', 'geode cake', 'designer cake', 'dessert table', 'mirror glaze cake'],
    socialLinks: { instagram: 'pinkcitybakes', facebook: 'PinkCityBakesJaipur' },
  },

  {
    userIndex: 12,
    businessName: 'Yummy Caterers Jaipur',
    tagline: 'Dal baati churma to pasta — we do it all',
    description: 'Full-service catering in Jaipur with deep roots in Rajasthani cuisine and expertise in multi-cuisine menus. Known for live cooking counters, chaat stalls, and traditional thali setups. Serving events from 25 to 500 guests. ISO-certified kitchen practices.',
    category: 'caterer',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'office_celebration'],
    city: 'Jaipur',
    area: 'Vaishali Nagar',
    address: 'Plot 44, Sector 7, Vaishali Nagar, Jaipur - 302021',
    phone: '+91 76543 11001',
    whatsapp: '+91 76543 11001',
    email: 'yummy@caterers.co.in',
    coverImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Small Gathering (30 pax)',
        description: 'Snacks + tea for small office/home events',
        price: 4500,
        includes: ['Samosa + 3 snacks', 'Tea & coffee', 'Cold drinks', 'Paper plates', '2 staff'],
        duration: '2 hrs',
        isPopular: false,
      },
      {
        name: 'Party Thali (60 pax)',
        description: 'Traditional Rajasthani thali service',
        price: 14000,
        includes: ['Dal baati churma', 'Gatte ki sabzi', 'Laal maas', 'Badam halwa', 'Papad + raita', 'Cold drinks', 'Full crockery', '5 staff'],
        duration: '4 hrs',
        isPopular: true,
      },
      {
        name: 'Buffet Extravaganza (150 pax)',
        description: 'Multi-cuisine lavish buffet spread',
        price: 38000,
        includes: ['Live chaat counter', '8 main dishes', 'Live dessert counter', 'Mocktail station', 'Full crockery', '10 uniformed staff', 'Cleanup'],
        duration: '5–6 hrs',
        isPopular: false,
      },
    ],
    rating: 4.4,
    reviewCount: 58,
    completedEvents: 310,
    priceRange: { min: 4500, max: 80000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['jaipur caterer', 'rajasthani food', 'party catering', 'buffet', 'thali service', 'event food'],
    socialLinks: {},
  },

  {
    userIndex: 13,
    businessName: 'Moments Captured',
    tagline: 'Photography that you will frame, not just post',
    description: 'Boutique photography studio in Jaipur that focuses on emotional, story-driven imagery. We are especially sought after for pre-birthday shoots, baby milestone photography, and anniversary surprises. All shoots include premium retouching using Lightroom & Capture One.',
    category: 'photographer',
    eventTypes: ['birthday', 'anniversary', 'baby_shower'],
    city: 'Jaipur',
    area: 'Bani Park',
    address: 'Studio 9, Sagar Marg, Bani Park, Jaipur - 302016',
    phone: '+91 65432 11001',
    whatsapp: '+91 65432 11001',
    email: 'hello@momentscaptured.in',
    coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Milestone Mini Shoot (90 min)',
        description: 'Focused shoot for cake smash / baby milestones',
        price: 2800,
        includes: ['90-min studio/location shoot', '80+ edited photos', 'Online gallery', '5-day delivery'],
        duration: '90 minutes',
        isPopular: false,
      },
      {
        name: 'Celebration Coverage',
        description: 'Event + portrait mix for birthday celebrations',
        price: 6500,
        includes: ['4-hour event coverage', '250+ edited photos', 'Portrait session', '3-min reel', '4-day delivery'],
        duration: '4 hours',
        isPopular: true,
      },
    ],
    rating: 4.9,
    reviewCount: 39,
    completedEvents: 128,
    priceRange: { min: 2800, max: 12000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['jaipur photographer', 'baby photography', 'milestone shoot', 'anniversary photography', 'birthday shoot'],
    socialLinks: { instagram: 'moments_captured_jaipur' },
  },

  // ── DELHI ──────────────────────────────────────────────
  {
    userIndex: 14,
    businessName: 'Dilli Dhamaka Decorations',
    tagline: 'Grand celebrations, Delhi style',
    description: 'Delhi NCR\'s high-energy event decoration company known for bold, dramatic setups. Specialised in LED-lit stages, neon sign boards, and 3D balloon sculptures. We service South Delhi, North Delhi, Gurgaon, and Noida. Team of 15 trained professionals.',
    category: 'decorator',
    eventTypes: ['birthday', 'anniversary', 'house_party', 'office_celebration', 'kids_party'],
    city: 'Delhi',
    area: 'Lajpat Nagar',
    address: '34, Central Market, Lajpat Nagar II, New Delhi - 110024',
    phone: '+91 98765 22001',
    whatsapp: '+91 98765 22001',
    email: 'dilli@dhamakadecor.in',
    coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Delhi Blast Birthday',
        description: 'High-energy birthday decor package',
        price: 6000,
        includes: ['150 metallic balloons', 'LED neon "Happy Birthday" sign', 'Custom backdrop 10×8 ft', 'Table decor ×6', 'Entry arch', 'LED fairy canopy'],
        duration: '3–4 hrs setup',
        isPopular: true,
      },
      {
        name: 'Luxury Event Setup',
        description: 'Premium large-scale event decoration',
        price: 15000,
        includes: ['300+ premium balloons', 'LED-lit stage', '3D balloon sculpture', 'Neon signs', 'Floral elements', 'Fog machine', 'Branded backdrop'],
        duration: '5–6 hrs setup',
        isPopular: false,
      },
    ],
    rating: 4.6,
    reviewCount: 37,
    completedEvents: 220,
    priceRange: { min: 4000, max: 20000 },
    isVerified: true,
    isFeatured: true,
    plan: 'premium',
    tags: ['delhi decorator', 'neon sign', 'LED backdrop', 'birthday decor delhi', 'NCR decorator'],
    socialLinks: { instagram: 'dilli_dhamaka_decor', facebook: 'DilliDhamakaDecorations' },
  },

  {
    userIndex: 15,
    businessName: 'Capital Cakes',
    tagline: "Delhi's most Instagrammable cakes",
    description: 'Premium artisan cake studio in Delhi with a reputation for jaw-dropping visual creations. Specialised in gravity-defying cakes, hand-painted oil-brush cakes, and elaborate drip cakes. Over 10,000 cakes delivered since 2018. All flavours available in eggless variants.',
    category: 'bakery',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'office_celebration', 'wedding'],
    city: 'Delhi',
    area: 'Greater Kailash',
    address: '5-M, Block M, Greater Kailash I, New Delhi - 110048',
    phone: '+91 87654 22001',
    whatsapp: '+91 87654 22001',
    email: 'order@capitalcakes.co.in',
    coverImage: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Drip Cake (1 kg)',
        description: 'Trendy drip-finish custom cake',
        price: 1400,
        includes: ['1 kg cake', 'Drip finish', 'Custom flavour', 'Sprinkles + toppers'],
        duration: 'Ready in 24 hrs',
        isPopular: false,
      },
      {
        name: 'Gravity-Defying Cake',
        description: 'Showstopper illusion cake',
        price: 4800,
        includes: ['2 kg gravity cake', 'Internal support structure', 'Custom theme', 'Luxury box'],
        duration: 'Ready in 48 hrs',
        isPopular: true,
      },
    ],
    rating: 4.7,
    reviewCount: 81,
    completedEvents: 890,
    priceRange: { min: 1400, max: 11000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['delhi bakery', 'gravity cake', 'drip cake', 'custom cake delhi', 'eggless cake', 'instagram cake'],
    socialLinks: { instagram: 'capitalcakes_delhi', facebook: 'CapitalCakesDelhi' },
  },

  {
    userIndex: 16,
    businessName: 'Metro DJ Services',
    tagline: 'Delhi\'s favourite DJ collective — 7 DJs, 1 booking',
    description: 'A collective of 7 professional DJs with individual specialisations — Bollywood, EDM, hip-hop, retro, and Punjabi folk. We operate under one brand so you always get the right DJ for your vibe. State-of-the-art sound systems available up to 15,000-watt configurations.',
    category: 'musician',
    eventTypes: ['birthday', 'house_party', 'anniversary', 'office_celebration'],
    city: 'Delhi',
    area: 'Karol Bagh',
    address: '14-A, Pusa Road, Karol Bagh, New Delhi - 110005',
    phone: '+91 76543 22001',
    whatsapp: '+91 76543 22001',
    email: 'book@metrodj.in',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'House Party Pack (4 hrs)',
        description: 'Perfect for residential/farmhouse parties',
        price: 6000,
        includes: ['4 hrs', 'Professional DJ', 'Full sound system', 'Basic LED lighting', 'All genres'],
        duration: '4 hours',
        isPopular: false,
      },
      {
        name: 'Event Pro (6 hrs)',
        description: 'Premium DJ for mid-to-large events',
        price: 12000,
        includes: ['6 hrs', 'Specialised genre DJ', 'Pro sound (5000W)', 'Intelligent LED', 'Subwoofer bass', 'Wireless mic'],
        duration: '6 hours',
        isPopular: true,
      },
    ],
    rating: 4.5,
    reviewCount: 29,
    completedEvents: 175,
    priceRange: { min: 6000, max: 25000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['delhi DJ', 'bollywood DJ', 'EDM DJ', 'house party music', 'sound system delhi'],
    socialLinks: { instagram: 'metro_dj_delhi' },
  },

  // ── MUMBAI ──────────────────────────────────────────────
  {
    userIndex: 17,
    businessName: 'Party Hub Mumbai',
    tagline: 'Mumbai\'s complete party solution under one roof',
    description: 'Full-service party planning and decoration company in Mumbai. We handle everything from concept to cleanup — decoration, catering coordination, photography, and entertainment. Specialised in terrace parties, beach-side setups, and high-rise apartment celebrations.',
    category: 'decorator',
    eventTypes: ['birthday', 'anniversary', 'house_party', 'office_celebration', 'kids_party'],
    city: 'Mumbai',
    area: 'Andheri West',
    address: '201, Lokhandwala Complex, Andheri West, Mumbai - 400053',
    phone: '+91 98765 33001',
    whatsapp: '+91 98765 33001',
    email: 'hello@partyhubmumbai.in',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
    packages: [
      {
        name: 'Mumbai Home Party',
        description: 'Compact apartment party decoration',
        price: 5000,
        includes: ['80 balloons', 'Custom backdrop', 'Table spreads ×4', 'Fairy lights', 'Happy Birthday board'],
        duration: '2–3 hrs setup',
        isPopular: false,
      },
      {
        name: 'Terrace Party Setup',
        description: 'Open-air terrace party complete setup',
        price: 10000,
        includes: ['Full terrace decoration', '150+ balloons', 'String lights', 'Custom theme elements', 'Seating arrangement', 'Welcome board'],
        duration: '4–5 hrs setup',
        isPopular: true,
      },
    ],
    rating: 4.6,
    reviewCount: 46,
    completedEvents: 280,
    priceRange: { min: 5000, max: 18000 },
    isVerified: true,
    isFeatured: true,
    plan: 'premium',
    tags: ['mumbai decorator', 'terrace party', 'apartment party', 'birthday decor mumbai', 'party planner'],
    socialLinks: { instagram: 'partyhub_mumbai', facebook: 'PartyHubMumbai' },
  },

  {
    userIndex: 18,
    businessName: 'Marine Drive Events',
    tagline: 'Experience the magic of celebrating by the sea',
    description: 'Premium event photography and coordination in Mumbai with a signature style influenced by Mumbai\'s iconic landscapes. We specialise in sunset sessions at Marine Drive/Bandra, indoor-outdoor hybrid events, and Bollywood-style birthday shoots.',
    category: 'photographer',
    eventTypes: ['birthday', 'anniversary', 'baby_shower'],
    city: 'Mumbai',
    area: 'Bandra',
    address: 'Studio 3, Hill Road, Bandra West, Mumbai - 400050',
    phone: '+91 87654 33001',
    whatsapp: '+91 87654 33001',
    email: 'shoots@marinedrive.events',
    coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Sunset Birthday Shoot',
        description: 'Iconic sunset shoot at iconic Mumbai locations',
        price: 5500,
        includes: ['2-hr outdoor shoot', '150+ edited photos', '3-min reel', 'Online gallery', '3-day delivery'],
        duration: '2 hours',
        isPopular: false,
      },
      {
        name: 'Full Celebration Coverage',
        description: 'Complete party + outdoor portrait session',
        price: 12000,
        includes: ['5-hr party coverage', '350+ edited photos', 'Outdoor portrait session (1 hr)', 'Cinematic film (5 min)', 'Photo book', '4-day delivery'],
        duration: '6 hours',
        isPopular: true,
      },
    ],
    rating: 4.8,
    reviewCount: 34,
    completedEvents: 115,
    priceRange: { min: 5500, max: 18000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['mumbai photographer', 'birthday shoot mumbai', 'marine drive shoot', 'bandra photographer', 'sunset photography'],
    socialLinks: { instagram: 'marine_drive_events' },
  },

  {
    userIndex: 19,
    businessName: 'Bombay Bakes Co.',
    tagline: 'Big city flavours, small batch love',
    description: 'Artisan small-batch cake studio in Bandra making some of Mumbai\'s most flavourful custom cakes. Known for the signature "Mumbai Cutting Chai Cake", mango basil tart, and Portuguese-inspired pastel de nata cake. All cakes use French Valrhona chocolate and European butter.',
    category: 'bakery',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'office_celebration'],
    city: 'Mumbai',
    area: 'Bandra West',
    address: '12A, Chapel Road, Bandra West, Mumbai - 400050',
    phone: '+91 76543 33001',
    whatsapp: '+91 76543 33001',
    email: 'cakes@bombaybakes.in',
    coverImage: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Signature Flavour Cake',
        description: 'Choose from our iconic Mumbai-inspired flavours',
        price: 1600,
        includes: ['1.2 kg cake', 'Signature flavour', 'Custom message', 'Luxury box'],
        duration: 'Ready in 24 hrs',
        isPopular: false,
      },
      {
        name: 'Celebration Tier Cake',
        description: '2-tier artistic creation',
        price: 4200,
        includes: ['2-tier (2.5 kg)', 'Handcrafted fondant art', 'Custom theme', 'Free Bandra delivery'],
        duration: 'Ready in 48 hrs',
        isPopular: true,
      },
    ],
    rating: 4.8,
    reviewCount: 72,
    completedEvents: 630,
    priceRange: { min: 1600, max: 9000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['mumbai bakery', 'bandra cakes', 'artisan cake', 'custom cake mumbai', 'fondant cake', 'designer cake'],
    socialLinks: { instagram: 'bombaybakes_co', facebook: 'BombayBakesCo' },
  },

  // ── PUNE ──────────────────────────────────────────────
  {
    userIndex: 20,
    businessName: 'Decor Dreams Pune',
    tagline: 'Where Pune parties come alive with colour and joy',
    description: 'Pune\'s fastest-growing event decoration company with expertise in modern, minimalist, and Bollywood-inspired party setups. Our team of 10 serves Koregaon Park, Baner, Kothrud, and all major Pune localities. Specialised in corporate anniversary décor and surprise birthday room setups.',
    category: 'decorator',
    eventTypes: ['birthday', 'anniversary', 'house_party', 'office_celebration', 'kids_party'],
    city: 'Pune',
    area: 'Koregaon Park',
    address: 'Shop 4, North Main Road, Koregaon Park, Pune - 411001',
    phone: '+91 98765 44001',
    whatsapp: '+91 98765 44001',
    email: 'hello@decordreams.in',
    coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80'],
    packages: [
      {
        name: 'Pune Basic Balloon Setup',
        description: 'Simple, cheerful balloon decoration for home parties',
        price: 3000,
        includes: ['80 latex & chrome balloons', 'Custom backdrop 7×5 ft', 'Table centrepieces ×4', 'Entry balloon cluster', 'Setup & cleanup'],
        duration: '2–3 hrs setup',
        isPopular: false,
      },
      {
        name: 'Modern Chic Package',
        description: 'Contemporary minimal decor with neon and metallics',
        price: 7000,
        includes: ['120 metallic balloons', 'Neon sign board (custom text)', 'Balloon column ×2', 'Fairy light backdrop', 'Table decor ×6', 'Welcome arch'],
        duration: '3–4 hrs setup',
        isPopular: true,
      },
      {
        name: 'Grand Celebration Setup',
        description: 'Full venue premium decoration for large events',
        price: 13000,
        includes: ['200+ chrome & foil balloons', 'LED neon + backdrop', 'Balloon arch at entrance', 'Fog machine', 'Photo booth corner', 'Stage decoration', 'Full cleanup'],
        duration: '5 hrs setup',
        isPopular: false,
      },
    ],
    rating: 4.5,
    reviewCount: 22,
    completedEvents: 140,
    priceRange: { min: 3000, max: 15000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['pune decorator', 'birthday decor pune', 'neon decor', 'balloon decoration', 'koregaon park'],
    socialLinks: { instagram: 'decordreams_pune' },
  },

  {
    userIndex: 21,
    businessName: 'Cake Canvas Pune',
    tagline: 'Every slice tells your story',
    description: 'Pune\'s premium artisan cake studio known for hand-painted watercolour cakes, naked cakes, and elaborate tier cakes. We source locally from Pune farms and use Belgian Callebaut chocolate exclusively. Our studio on FC Road is open for cake consultations every day 10 AM–7 PM.',
    category: 'bakery',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'office_celebration', 'wedding'],
    city: 'Pune',
    area: 'FC Road',
    address: '22, Fergusson College Road, Shivajinagar, Pune - 411004',
    phone: '+91 87654 44001',
    whatsapp: '+91 87654 44001',
    email: 'orders@cakecanvas.in',
    coverImage: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Watercolour Art Cake',
        description: 'Stunning hand-painted watercolour effect cake',
        price: 2200,
        includes: ['1.5 kg cake', 'Hand-painted watercolour design', 'Custom flavour', 'Premium box', 'Free delivery in Pune'],
        duration: 'Ready in 36 hrs',
        isPopular: true,
      },
      {
        name: 'Naked Rustic Cake',
        description: 'Trendy semi-naked cake with fresh flowers',
        price: 2800,
        includes: ['2 kg naked cake', 'Fresh flower topper', 'Drip finish', 'Gold leaf accents', 'Box & ribbon'],
        duration: 'Ready in 36 hrs',
        isPopular: false,
      },
      {
        name: 'Tier Showstopper',
        description: '3-tier luxury cake for landmark occasions',
        price: 6500,
        includes: ['3-tier cake (6 kg total)', 'Fondant art or watercolour', 'Fresh flower accents', 'Custom figurines', 'Luxury display box'],
        duration: 'Ready in 48 hrs',
        isPopular: false,
      },
    ],
    rating: 4.7,
    reviewCount: 41,
    completedEvents: 380,
    priceRange: { min: 1200, max: 10000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['pune bakery', 'watercolour cake', 'naked cake', 'artisan cake pune', 'FC road cake', 'custom cake'],
    socialLinks: { instagram: 'cake_canvas_pune', facebook: 'CakeCanvasPune' },
  },

  {
    userIndex: 22,
    businessName: 'Fun Zone Entertainers',
    tagline: 'Because every child deserves a legendary party',
    description: 'Pune\'s most in-demand kids\' entertainment company offering trained performers, interactive games, and themed character experiences. We\'ve entertained at over 600 birthday parties across Pune, Pimpri-Chinchwad, and PCMC. Our performers undergo child safety background checks and first-aid training.',
    category: 'entertainer',
    eventTypes: ['birthday', 'kids_party', 'office_celebration'],
    city: 'Pune',
    area: 'Baner',
    address: 'Office 11, Baner Pashan Link Road, Baner, Pune - 411045',
    phone: '+91 76543 44001',
    whatsapp: '+91 76543 44001',
    email: 'book@funzone.events',
    coverImage: 'https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Mini Fun Pack (1 hr)',
        description: 'Games host + 1 performance for smaller parties',
        price: 2500,
        includes: ['1-hr party games host', 'Musical chairs + pass the parcel', 'Prize distribution', 'Balloon animals for kids'],
        duration: '1 hour',
        isPopular: false,
      },
      {
        name: 'Character Party Package',
        description: 'Favourite character visit + games + activities',
        price: 5500,
        includes: ['Character in full costume (30 min)', 'Photo ops with character', '90-min hosted games', 'Face painting', 'Magic show (20 min)', 'Return gifts ×10'],
        duration: '2 hours',
        isPopular: true,
      },
      {
        name: 'Full Entertainment Blast',
        description: 'The complete kids party entertainment experience',
        price: 9000,
        includes: ['2 performers', 'Character visit (45 min)', 'Magic show', 'Puppet show', 'Face painting (all guests)', 'Craft activity', 'Party games with prizes', 'Return gift kits ×15'],
        duration: '3 hours',
        isPopular: false,
      },
    ],
    rating: 4.8,
    reviewCount: 67,
    completedEvents: 420,
    priceRange: { min: 2500, max: 10000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['kids entertainer', 'birthday party pune', 'character party', 'kids games host', 'face painting pune', 'party entertainer'],
    socialLinks: { instagram: 'funzone_pune_entertainers', facebook: 'FunZoneEntertainersPune' },
  },

  // ── HYDERABAD ──────────────────────────────────────────────
  {
    userIndex: 23,
    businessName: 'Nawabi Decorators',
    tagline: 'Celebrate with the grandeur of Hyderabad\'s Nawabi heritage',
    description: 'Hyderabad\'s most prestigious event decoration studio blending Mughal-inspired aesthetics with modern celebration design. Experts in shahi mehendi setups, rose petal mandap décor, and large-scale birthday extravaganzas. Serving Banjara Hills, Jubilee Hills, Hitech City, and Secunderabad.',
    category: 'decorator',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party', 'wedding'],
    city: 'Hyderabad',
    area: 'Banjara Hills',
    address: 'Shop 8, Road No. 12, Banjara Hills, Hyderabad - 500034',
    phone: '+91 98765 55001',
    whatsapp: '+91 98765 55001',
    email: 'nawabi@decorators.in',
    coverImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Nawabi Birthday Setup',
        description: 'Royally inspired birthday decoration',
        price: 5500,
        includes: ['120 premium balloons', 'Shahi backdrop with arch (10×7 ft)', 'Rose & mogra floral elements', 'LED fairy curtain', 'Table decor ×6', 'Setup & takedown'],
        duration: '3–4 hrs setup',
        isPopular: false,
      },
      {
        name: 'Royal Anniversary Surprise',
        description: 'Intimate romantic setup with Nawabi flair',
        price: 8000,
        includes: ['Rose petal pathway', 'Candle arrangement (30 candles)', 'Floral arch backdrop', 'Rose bouquet ×2', 'Fairy light curtain', 'Gold balloon cluster', 'Rose petals on bed/table'],
        duration: '2–3 hrs setup',
        isPopular: true,
      },
      {
        name: 'Grand Nawabi Experience',
        description: 'Full royal Hyderabadi venue transformation',
        price: 16000,
        includes: ['200+ premium balloons', 'Grand shahi stage setup', 'Flower mandap structure', 'Mogra & rose garlands', 'LED chandelier', 'Fog machine', 'Photo booth', 'Full cleanup'],
        duration: '5–6 hrs setup',
        isPopular: false,
      },
    ],
    rating: 4.7,
    reviewCount: 33,
    completedEvents: 210,
    priceRange: { min: 5500, max: 20000 },
    isVerified: true,
    isFeatured: true,
    plan: 'premium',
    tags: ['hyderabad decorator', 'nawabi decor', 'birthday decor hyderabad', 'royal decoration', 'banjara hills decorator'],
    socialLinks: { instagram: 'nawabi_decorators_hyd', facebook: 'NawabiDecoratorsHyderabad' },
  },

  {
    userIndex: 24,
    businessName: 'Biryani Beats Catering',
    tagline: 'Dum biryani + party beats — the full Hyderabadi experience',
    description: 'Hyderabad\'s most iconic party catering brand serving dum biryani and full South Indian, North Indian, and Continental menus at celebrations. Our signature Kacchi Gosht biryani is made in traditional handi over real charcoal. We serve parties from 30 to 1000 guests across Greater Hyderabad.',
    category: 'caterer',
    eventTypes: ['birthday', 'anniversary', 'house_party', 'office_celebration', 'baby_shower'],
    city: 'Hyderabad',
    area: 'Jubilee Hills',
    address: '45, Road No. 36, Jubilee Hills, Hyderabad - 500033',
    phone: '+91 87654 55001',
    whatsapp: '+91 87654 55001',
    email: 'catering@biryanibeats.in',
    coverImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Biryani Bash (40 pax)',
        description: 'Signature biryani + sides for medium gatherings',
        price: 8000,
        includes: ['Dum biryani (veg + non-veg)', 'Mirchi ka salan', 'Raita', 'Sheermal bread', 'Double ka meetha dessert', 'Cold drinks', '3 service staff'],
        duration: '3 hrs service',
        isPopular: true,
      },
      {
        name: 'Party Spread (80 pax)',
        description: 'Full Hyderabadi + multi-cuisine spread',
        price: 18000,
        includes: ['Live biryani counter', '2 starters', '4 main course', 'Breads', 'Dessert counter', 'Mocktail bar', 'Crockery & cutlery', '6 uniformed staff'],
        duration: '4–5 hrs service',
        isPopular: false,
      },
      {
        name: 'Corporate Feast (150 pax)',
        description: 'Premium multi-cuisine corporate catering',
        price: 38000,
        includes: ['Live counters (biryani + pasta + chaat)', '6 main dishes', 'Salad bar', 'Dessert counter', 'Mocktail station', 'Full crockery', '10 staff', 'Post-event cleanup'],
        duration: '5–6 hrs service',
        isPopular: false,
      },
    ],
    rating: 4.6,
    reviewCount: 48,
    completedEvents: 295,
    priceRange: { min: 8000, max: 90000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['hyderabad caterer', 'biryani catering', 'party food hyderabad', 'dum biryani', 'jubilee hills caterer'],
    socialLinks: { instagram: 'biryanibeats_hyd' },
  },

  {
    userIndex: 25,
    businessName: 'Charminar Clicks',
    tagline: 'Timeless frames from the City of Pearls',
    description: 'Hyderabad\'s award-winning event photography studio known for dramatic lighting, Charminar-backdrop shoots, and heritage-inspired visual storytelling. Team of 4 photographers and 2 videographers. Specialised in first birthday shoots, anniversary films, and baby shower documentation.',
    category: 'photographer',
    eventTypes: ['birthday', 'anniversary', 'baby_shower', 'house_party'],
    city: 'Hyderabad',
    area: 'Hitech City',
    address: 'Studio 6, Cyber Towers, Hitech City, Hyderabad - 500081',
    phone: '+91 76543 55001',
    whatsapp: '+91 76543 55001',
    email: 'shoots@charminarcclicks.in',
    coverImage: 'https://images.unsplash.com/photo-1556103255-4443dbae8e5a?w=800&q=80',
    images: [],
    packages: [
      {
        name: 'Pearl City Shoot (3 hrs)',
        description: 'Indoor or outdoor event coverage',
        price: 4500,
        includes: ['3-hr shoot', '200+ edited photos', 'Short reel (60 sec)', 'Online gallery', '5-day delivery'],
        duration: '3 hours',
        isPopular: false,
      },
      {
        name: 'Heritage Story Package',
        description: 'Full-day cinematic event + heritage location shoot',
        price: 10000,
        includes: ['6-hr event coverage', '350+ edited photos', 'Heritage location portraits (1 hr)', '5-min cinematic film', 'Drone shots (30 min)', 'Coffee table album', '4-day delivery'],
        duration: '7 hours',
        isPopular: true,
      },
    ],
    rating: 4.8,
    reviewCount: 29,
    completedEvents: 105,
    priceRange: { min: 4500, max: 16000 },
    isVerified: true,
    isFeatured: false,
    plan: 'basic',
    tags: ['hyderabad photographer', 'birthday shoot hyderabad', 'charminar photography', 'cinematic film', 'hitech city photographer'],
    socialLinks: { instagram: 'charminar_clicks_hyd' },
  },
];

// ─── 3. REVIEWS DATA ─────────────────────────────────────
// Format: { vendorIndex (in RAW_VENDORS), customerIndex (in RAW_CUSTOMERS), ...fields }
const RAW_REVIEWS = [
  // Priya Balloon Decor (vendorIndex 0)
  { vI: 0, cI: 0, rating: 5, title: 'Absolutely stunning!', comment: 'Priya and her team transformed our living room for Aryan\'s 5th birthday. The balloon arch at the entrance was jaw-dropping and my son was over the moon. Every detail was exactly as discussed. Highly recommend to anyone in Bhopal!', eventType: 'birthday', isVerified: true },
  { vI: 0, cI: 3, rating: 5, title: 'Made our anniversary unforgettable', comment: 'Booked the Premium Grand Setup for our 10th anniversary party. The rose-gold balloon wall was absolutely romantic. Arrived on time, worked neatly, and cleared up everything after. Will definitely book again next year!', eventType: 'anniversary', isVerified: true },
  { vI: 0, cI: 9, rating: 4, title: 'Great work, minor delay', comment: 'The balloon theme setup for my daughter\'s birthday was lovely. Colors exactly matched our theme. Only reason for 4 stars is the team arrived 30 minutes late, but they made up for it by working quickly. Overall happy!', eventType: 'birthday', isVerified: true },
  { vI: 0, cI: 14, rating: 5, title: 'Baby shower goals!', comment: 'The pastel balloon ceiling cloud setup for my baby shower was the most beautiful thing I\'ve ever seen. All my guests were clicking photos non-stop. Thank you Priya!', eventType: 'baby_shower', isVerified: true },

  // Sweet Bakes (vendorIndex 1)
  { vI: 1, cI: 1, rating: 5, title: 'Best cake in Bhopal, period.', comment: 'Ordered the 3-tier fondant cake for our daughter\'s 7th birthday. The mermaid theme was executed with incredible detail — my daughter cried with joy. The taste was even better than the looks! Chocolate sponge + mango cream combo was divine.', eventType: 'birthday', isVerified: true },
  { vI: 1, cI: 4, rating: 4, title: 'Beautiful photo cake', comment: 'The 2kg photo cake with my husband\'s picture came out gorgeous. Slightly over-sweetened for our taste but visually stunning and delivery was on time. Would order again.', eventType: 'anniversary', isVerified: true },
  { vI: 1, cI: 9, rating: 5, title: 'Cupcake tower was a showstopper', comment: '24 unicorn-themed cupcakes on a tiered stand — my daughter\'s party guests couldn\'t stop talking about it. Super fresh and delicious. Ordered 2 days in advance, picked up on time.', eventType: 'kids_party', isVerified: true },

  // ShutterStop Photography (vendorIndex 2)
  { vI: 2, cI: 0, rating: 5, title: 'Photography that made us cry (happy tears)', comment: 'Hired ShutterStop for our parents\' 30th anniversary celebration. The photos were so emotional and beautifully composed. The team was invisible during the party but caught every single important moment. The 5-min film they made is something we\'ll treasure forever.', eventType: 'anniversary', isVerified: true },
  { vI: 2, cI: 3, rating: 5, title: 'Outstanding birthday coverage', comment: 'Full Event Package for my son\'s 1st birthday. Every milestone moment — cake smash, family hugs, first bite — was captured perfectly. Delivered the gallery in 4 days. Highly professional.', eventType: 'birthday', isVerified: true },

  // Balloon World (vendorIndex 3)
  { vI: 3, cI: 1, rating: 5, title: 'Room surprise exceeded all expectations!', comment: 'Booked the Room Surprise Setup for my husband\'s 40th birthday. He walked in and literally couldn\'t speak — the room was completely filled with gold and black balloons. Worth every rupee!', eventType: 'birthday', isVerified: true },
  { vI: 3, cI: 9, rating: 4, title: 'Great balloon arch for entry', comment: 'The balloon arch at our house party entrance looked beautiful. Used a coral and white palette which was exactly what I requested. Setup was fast. Took down 1 star as a few balloons popped during the event.', eventType: 'house_party', isVerified: false },

  // DJ Rohan (vendorIndex 6)
  { vI: 6, cI: 7, rating: 5, title: 'Rohan is THE best DJ in Indore', comment: 'Booked DJ Rohan for my 30th birthday house party. He read the crowd brilliantly — started with Bollywood, shifted to EDM when the younger crowd arrived, then closed with 90s retro that got my parents dancing. Epic night!', eventType: 'birthday', isVerified: true },
  { vI: 6, cI: 2, rating: 5, title: 'Office party was lit!', comment: 'We hired DJ Rohan for our company\'s annual day in Indore. The sound system was top class — crystal clear audio even at the back of a 400-person hall. Rohan\'s energy was infectious. All 200 employees were on the dance floor by 9 PM.', eventType: 'office_celebration', isVerified: true },

  // Magic Masti (vendorIndex 7)
  { vI: 7, cI: 1, rating: 5, title: 'The kids LOST IT (in the best way)', comment: 'Hired Magic Masti for my 5-year-old\'s birthday in Indore. 20 kids, ages 3–9 — all of them glued to the performance for 2 solid hours. The magician involved every single child. Best ₹4000 I\'ve ever spent!', eventType: 'kids_party', isVerified: true },
  { vI: 7, cI: 8, rating: 5, title: 'My son still talks about it 2 months later', comment: 'Grand Entertainment Show for 15 kids — the magic show, puppet theatre, and face painting combo was outstanding. All the return gift kits were lovely too. Professional, punctual, and genuinely passionate about kids\' entertainment.', eventType: 'birthday', isVerified: true },

  // Rangoli Decorators (vendorIndex 10)
  { vI: 10, cI: 2, rating: 5, title: 'Royal Jaipur setup was breathtaking', comment: 'Booked Rangoli Decorators for my mother\'s 60th birthday. The traditional Rajasthani setup with marigold drapes and mirror-work backdrop was absolutely regal. All guests thought we\'d hired a 5-star event planner. Incredible value!', eventType: 'birthday', isVerified: true },
  { vI: 10, cI: 12, rating: 4, title: 'Lovely anniversary decor', comment: 'The romantic setup for our 15th anniversary was beautiful. Candles, roses, and fairy lights created the perfect mood. One flower arrangement was slightly different from the catalogue photo but overall very happy with the experience.', eventType: 'anniversary', isVerified: true },

  // Pink City Bakes (vendorIndex 11)
  { vI: 11, cI: 2, rating: 5, title: 'The geode cake was a work of art', comment: 'Ordered the amethyst geode cake for my wife\'s birthday. The purple crystal details were hand-crafted and looked museum-worthy. It tasted even better — raspberry and white chocolate combo was incredible. Highly recommend!', eventType: 'birthday', isVerified: true },
  { vI: 11, cI: 8, rating: 5, title: 'Best baby shower cake', comment: 'The baby elephant fondant cake for my sister\'s shower was adorable. All the guests were cooing over it before we even cut it. Eggless option was available which was important for us. Great service!', eventType: 'baby_shower', isVerified: true },

  // Dilli Dhamaka (vendorIndex 14)
  { vI: 14, cI: 4, rating: 5, title: 'Delhi-level grand birthday setup!', comment: 'The LED neon birthday setup transformed our Lajpat Nagar home into a party venue. The custom "Happy 25th Pooja" neon sign was the highlight — everyone wanted a photo with it. Professional team, arrived early, no mess left behind.', eventType: 'birthday', isVerified: true },
  { vI: 14, cI: 10, rating: 4, title: 'Great work for office party', comment: 'Hired Dilli Dhamaka for our annual team celebration. The corporate setup looked premium. Slight communication delay initially but once confirmed, the execution was flawless. Will book for our next event.', eventType: 'office_celebration', isVerified: true },

  // Bombay Bakes Co. (vendorIndex 19)
  { vI: 19, cI: 5, rating: 5, title: 'The Cutting Chai Cake blew our minds', comment: 'Ordered the signature Mumbai Cutting Chai Cake for my Dad\'s 60th birthday. The combination of masala chai sponge with cardamom cream is something I\'ve never tasted before. All my Bandra friends asked for the number immediately!', eventType: 'birthday', isVerified: true },
  { vI: 19, cI: 11, rating: 5, title: 'Small-batch quality shows in every bite', comment: 'The 2-tier celebration cake for my wife\'s birthday was gorgeous and tasted phenomenal. Ordered on a Wednesday, picked up Friday — perfect. Using Valrhona chocolate really makes a difference. Will never order from a bakery again!', eventType: 'anniversary', isVerified: true },

  // Party Hub Mumbai (vendorIndex 17)
  { vI: 17, cI: 5, rating: 4, title: 'Great terrace party setup!', comment: 'Our rooftop birthday setup was beautiful — fairy lights everywhere, a gorgeous balloon arch, and the custom theme was spot on. Would give 5 stars but one string of lights stopped working mid-party. They fixed it quickly though.', eventType: 'birthday', isVerified: true },
  { vI: 17, cI: 11, rating: 5, title: 'Best Mumbai party experience', comment: 'Party Hub did our anniversary terrace celebration. From draping to lighting to cake table setup, everything was perfect. They even helped coordinate the catering delivery. Very professional and clearly experienced.', eventType: 'anniversary', isVerified: true },

  // Spice Trail Caterers (vendorIndex 4)
  { vI: 4, cI: 14, rating: 5, title: 'Food was absolutely delicious!', comment: 'Hired Spice Trail for my son\'s birthday party with 45 guests. The paneer dishes and biryani were outstanding — tasted completely home-cooked. Staff was polite and efficient. Got so many compliments from guests. Will definitely hire again!', eventType: 'birthday', isVerified: true },
  { vI: 4, cI: 3, rating: 4, title: 'Good food, reliable service', comment: 'Used Spice Trail for our baby shower (30 guests). Menu was tasty and portions were generous. One dessert item ran out before all guests could have it, but the team quickly arranged alternatives. Overall satisfied.', eventType: 'baby_shower', isVerified: true },

  // Petal & Bloom (vendorIndex 5)
  { vI: 5, cI: 14, rating: 5, title: 'The most beautiful flower arrangements', comment: 'Ordered the centrepiece collection for our anniversary dinner at home. Six tables all looking like they were from a 5-star restaurant. Flowers were super fresh and fragrant. Received so many compliments!', eventType: 'anniversary', isVerified: true },

  // Floral Fantasy Indore (vendorIndex 9)
  { vI: 9, cI: 7, rating: 5, title: 'Preserved rose box is gorgeous!', comment: 'Ordered the preserved rose box as a birthday gift for my wife. She absolutely loved it — beautiful packaging, rich colours, and knowing it will last a year made it extra special. Will definitely order again!', eventType: 'birthday', isVerified: true },

  // Marine Drive Events (vendorIndex 18)
  { vI: 18, cI: 5, rating: 5, title: 'Sunset shoot was magical', comment: 'Our anniversary sunset shoot at Bandra seaface with Marine Drive Events was the most romantic experience. The golden hour lighting in the photos is ethereal. The videographer made us feel completely at ease and natural. 10/10!', eventType: 'anniversary', isVerified: true },

  // Yummy Caterers (vendorIndex 12)
  { vI: 12, cI: 2, rating: 4, title: 'Dal baati was the star!', comment: 'Hired Yummy Caterers for our family reunion in Jaipur (70 guests). The traditional Rajasthani thali was a massive hit, especially the dal baati churma. Setup was clean and staff was courteous. Would book again for a traditional event.', eventType: 'house_party', isVerified: true },

  // FrameWorks Photography (vendorIndex 8)
  { vI: 8, cI: 7, rating: 5, title: 'Emotional and artistic coverage', comment: 'The story package for our baby\'s first birthday was phenomenal. The team documented every single emotion — from the cake smash to grandparents\' joy. The 5-min film made our entire family cry watching it together. Thank you FrameWorks!', eventType: 'birthday', isVerified: true },

  // Capital Cakes Delhi (vendorIndex 15)
  { vI: 15, cI: 10, rating: 5, title: 'The gravity cake was pure art', comment: 'Ordered the gravity-defying "Books + Coffee" themed cake for a bookworm colleague\'s farewell. When it arrived, the entire office gathered around to stare at it for 10 minutes before anyone thought to cut it. Tasted as amazing as it looked!', eventType: 'office_celebration', isVerified: true },

  // Metro DJ Delhi (vendorIndex 16)
  { vI: 16, cI: 4, rating: 5, title: 'Best party of our lives!', comment: 'Booked Metro DJ for our New Year\'s Eve house party with 50 friends. The Bollywood + EDM mix was perfect for our crowd. Sound was crystal clear and powerful without being painful. The DJ was professional and took requests graciously. Will book every year!', eventType: 'house_party', isVerified: true },
  // ── Extra reviews for existing vendors ──────────────────
  // FrameWorks Photography extra (vI 8)
  { vI: 8, cI: 13, rating: 5, title: 'Absolutely loved our anniversary coverage', comment: 'FrameWorks captured our surprise anniversary party in Indore beautifully. The candid shots of my parents\' expressions when they walked in are priceless. Delivered the gallery in just 3 days. Will book for every milestone!', eventType: 'anniversary', isVerified: true },
  // Moments Captured extra (vI 13)
  { vI: 13, cI: 12, rating: 4, title: 'Lovely baby milestone shoot', comment: 'Booked Moments Captured for our baby\'s 6-month shoot. The studio setup was clean and calm which kept her relaxed. Photos were gorgeous — very natural and warm. Minor wish: more prop variety. Overall very satisfied.', eventType: 'baby_shower', isVerified: true },
  // Petal & Bloom extra (vI 5)
  { vI: 5, cI: 9, rating: 5, title: 'Flowers made our home look like a resort', comment: 'Ordered the full venue floral decor for my wife\'s 40th birthday dinner. Petal & Bloom turned our living room into something from a 5-star magazine spread. The hanging chandelier was the star of the show. Highly recommended!', eventType: 'birthday', isVerified: true },
  // Floral Fantasy extra (vI 9)
  { vI: 9, cI: 4, rating: 5, title: 'Preserved roses arrived perfect!', comment: 'Ordered the preserved rose box for my sister\'s birthday — she lives in Delhi and I got it delivered. Packaging was excellent, roses were pristine and vibrant. She called me crying happy tears! Will order again for sure.', eventType: 'birthday', isVerified: true },
  // Yummy Caterers extra (vI 12)
  { vI: 12, cI: 13, rating: 5, title: 'Food was the best part of the party', comment: 'Hired Yummy Caterers for 80 guests at my husband\'s 50th. The live chaat counter was a massive hit — guests queued up three times! Dal makhani and butter chicken were absolutely restaurant-quality. Professional team, zero complaints.', eventType: 'birthday', isVerified: true },
  // Capital Cakes extra (vI 15)
  { vI: 15, cI: 4, rating: 5, title: 'Drip cake was perfection', comment: 'Ordered the strawberry drip cake for my daughter\'s birthday — the pink and gold colour combo was exactly as requested. Tasted incredible and held shape for 4 hours at the party. Will order again!', eventType: 'birthday', isVerified: true },
  // Metro DJ extra (vI 16)
  { vI: 16, cI: 11, rating: 4, title: 'Great music, good value', comment: 'Booked Metro DJ for our company annual dinner in Delhi. The Bollywood set was fantastic and even got the seniors dancing. Setup was professional and on time. One feedback: could have a slightly wider retro selection. But overall very good!', eventType: 'office_celebration', isVerified: true },
  // Party Hub Mumbai extra (vI 17)
  { vI: 17, cI: 6, rating: 5, title: 'Rooftop birthday was incredible', comment: 'Party Hub set up our Andheri rooftop for a Bollywood retro theme 30th birthday. The fairy lights + vinyl backdrop + gold foil balloons looked stunning at sunset. 50 guests, all impressed. They handled everything smoothly.', eventType: 'birthday', isVerified: true },
  // Marine Drive Events extra (vI 18)
  { vI: 18, cI: 11, rating: 5, title: 'The Bandra shoot was cinematic', comment: 'Our 10-year anniversary outdoor shoot at Bandra fort with Marine Drive Events was pure magic. The drone shots over the sea are screensaver-worthy. They made us feel completely comfortable and natural. The film edit left us speechless.', eventType: 'anniversary', isVerified: true },
  // Sweet Bakes extra (vI 1)
  { vI: 1, cI: 14, rating: 5, title: 'Fondant cake was better than a bakery in 5-star hotel', comment: 'Ordered the 3-tier Fondant Masterpiece for my parents\' 35th anniversary in Bhopal. The floral fondant art with gold leaf accents was extraordinary. Guests thought it came from a Mumbai hotel. Absolutely outstanding!', eventType: 'anniversary', isVerified: true },
  // ShutterStop extra (vI 2)
  { vI: 2, cI: 13, rating: 4, title: 'Good photos, delivery took a bit longer', comment: 'Hired ShutterStop for a baby shower in Bhopal. The photos were genuinely beautiful — very candid and natural. Delivery took 8 days instead of the promised 7. But quality made up for the slight delay. Would book again.', eventType: 'baby_shower', isVerified: true },
  // DJ Rohan extra (vI 6)
  { vI: 6, cI: 13, rating: 5, title: 'Best anniversary party vibes ever', comment: 'Hired DJ Rohan for our 25th anniversary celebration in Indore. He played every song we loved from the 90s and 2000s. The whole family was on the dance floor for 3 straight hours. Professional, enthusiastic, and genuinely fun.', eventType: 'anniversary', isVerified: true },
  // Magic Masti extra (vI 7)
  { vI: 7, cI: 14, rating: 5, title: 'Magic Masti = pure joy for every child', comment: 'Third time booking Magic Masti for different kids\' parties. They never disappoint. This time for 20 kids aged 3–9. The new illusion trick (disappearing cake!) had every child screaming with delight. Unmissable if you\'re in Indore!', eventType: 'kids_party', isVerified: true },
  // Rangoli Decorators extra (vI 10)
  { vI: 10, cI: 8, rating: 5, title: 'Modern Minimal package was stunning', comment: 'Booked the Modern Minimal Package for a ladies-only 40th birthday. Pastel balloons, neon sign with a witty quote, and the geometric decor elements were so Instagrammable. Every photo came out picture-perfect. Love Rangoli!', eventType: 'birthday', isVerified: true },
  // Pink City Bakes extra (vI 11)
  { vI: 11, cI: 13, rating: 4, title: 'Dessert table was gorgeous', comment: 'Ordered the Dessert Table Setup for my daughter\'s 16th birthday in Jaipur. The centrepiece cake with 24 cupcakes and 12 macarons looked incredible. Macarons were slightly chewy but everything else was perfect. Very happy overall!', eventType: 'birthday', isVerified: true },
  // Spice Trail extra (vI 4)
  { vI: 4, cI: 0, rating: 5, title: 'Office celebration food was fantastic', comment: 'Ordered the Snack Pack for 20 employees for a team achievement celebration. The samosa and paneer tikka were fresh and hot — team kept going back for seconds. Arrived on time, setup quickly. Will hire for our next office event!', eventType: 'office_celebration', isVerified: true },
  // Balloon World extra (vI 3)
  { vI: 3, cI: 4, rating: 5, title: 'Gender reveal was PERFECT', comment: 'Balloon World set up a surprise gender reveal for us. The giant pink balloon box burst perfectly on cue — pink confetti everywhere! All our family were in tears. The team was discreet, professional, and made the whole moment magical. Thank you!', eventType: 'baby_shower', isVerified: true },

  // ── New city vendor reviews ──────────────────────────────
  // Decor Dreams Pune (vI 20)
  { vI: 20, cI: 6, rating: 5, title: 'Modern Chic package was a showstopper', comment: 'Decor Dreams set up a neon and balloon decor for my 30th birthday in Koregaon Park. The custom neon sign with my name and the metallic silver balloons looked absolutely stunning. My Instagram post got 500 likes overnight!', eventType: 'birthday', isVerified: true },
  { vI: 20, cI: 2, rating: 4, title: 'Good decor, slight delay', comment: 'Hired Decor Dreams for a house party in Baner, Pune. The work quality was excellent — loved the fairy light backdrop. Team arrived 20 minutes late but made up for it with extra effort. Would book again.', eventType: 'house_party', isVerified: false },
  // Cake Canvas Pune (vI 21)
  { vI: 21, cI: 6, rating: 5, title: 'Watercolour cake was literally art', comment: 'Ordered the watercolour cake from Cake Canvas for a friend\'s birthday in Pune. It was so beautiful everyone hesitated to cut it. Lavender and rose gold palette was exactly what we asked for. Tasted divine — passion fruit cream filling!', eventType: 'birthday', isVerified: true },
  { vI: 21, cI: 7, rating: 5, title: 'Naked cake was everything', comment: 'The naked rustic cake for our anniversary was exactly the vibe we wanted — understated but beautiful. Fresh marigold and mint sprig topper was so elegant. Delivered to Indore via cold packaging — arrived in perfect condition!', eventType: 'anniversary', isVerified: true },
  // Fun Zone Entertainers Pune (vI 22)
  { vI: 22, cI: 6, rating: 5, title: 'Best kids party we\'ve ever attended', comment: 'Fun Zone came to my son\'s Spider-Man birthday in Baner, Pune. The Spider-Man character was incredible — the kids completely believed it was real! Games, face painting, and the magic show all ran like clockwork. 15 very happy 6-year-olds!', eventType: 'kids_party', isVerified: true },
  { vI: 22, cI: 1, rating: 5, title: 'Office Fun Day was a massive hit', comment: 'Hired Fun Zone for a company Fun Day with 60 adults in Pune. They adapted their games to an adult audience brilliantly — tug of war, relay races, and the team trivia were hilarious. Everyone said it was the best team event ever!', eventType: 'office_celebration', isVerified: true },
  // Nawabi Decorators Hyderabad (vI 23)
  { vI: 23, cI: 6, rating: 5, title: 'Royal setup beyond expectations!', comment: 'Nawabi Decorators transformed our home in Jubilee Hills for a grand 60th birthday. The shahi backdrop with marigold garlands and LED chandelier was absolutely regal. 100 guests all gasped when they walked in. Top-class team!', eventType: 'birthday', isVerified: true },
  { vI: 23, cI: 10, rating: 5, title: 'Anniversary surprise was magical', comment: 'Booked the Royal Anniversary Surprise for my wife. Came home to find rose petals, 30 candles, and a floral arch in our bedroom. She was completely overwhelmed. Nawabi executed it perfectly while we were out. Unforgettable evening!', eventType: 'anniversary', isVerified: true },
  // Biryani Beats Catering (vI 24)
  { vI: 24, cI: 6, rating: 5, title: 'Hyderabad biryani at its absolute best', comment: 'Biryani Beats catered our family reunion with 60 guests in Hyderabad. The kacchi gosht biryani was absolutely authentic — my Nana said it was the best she\'d had in 20 years. Salan and sheermal were perfect accompaniments. Will rehire!', eventType: 'house_party', isVerified: true },
  { vI: 24, cI: 7, rating: 4, title: 'Great food, slight delay in setup', comment: 'Hired Biryani Beats for our office celebration (70 pax) in Hitech City. The biryani was phenomenal and the mocktail bar was a great touch. Setup started 15 mins late but service was smooth once started. Overall excellent quality!', eventType: 'office_celebration', isVerified: true },
  // Charminar Clicks (vI 25)
  { vI: 25, cI: 6, rating: 5, title: 'Heritage shoot was breathtaking', comment: 'Booked the Heritage Story Package for our 5th anniversary. The Charminar-area portraits combined with our home party coverage created the most beautiful photo story. The drone shots over the old city are the finest photos I own. Truly exceptional team!', eventType: 'anniversary', isVerified: true },
  { vI: 25, cI: 7, rating: 5, title: 'First birthday film made us cry', comment: 'Charminar Clicks covered our daughter\'s first birthday in Hyderabad. Every single important moment was captured — crawling to the cake, her confused cake smash face, grandparents\' joy. The 5-min film plays on loop in our home now. Perfect!', eventType: 'birthday', isVerified: true },
];

// ─── 4. BOOKINGS DATA ────────────────────────────────────
// customerIndex → RAW_CUSTOMERS, vendorIndex → RAW_VENDORS
const RAW_BOOKINGS = [
  { cI: 0, vI: 0, eventType: 'birthday', eventDate: '2025-04-15', eventTime: '16:00', guestCount: 30, venue: 'Priya\'s home, MP Nagar, Bhopal', city: 'Bhopal', specialRequests: 'Galaxy theme — deep purple and silver colours please', totalAmount: 5500, advanceAmount: 2000, status: 'completed', paymentStatus: 'paid', packageName: 'Theme Party Package' },
  { cI: 3, vI: 1, eventType: 'birthday', eventDate: '2025-05-10', eventTime: '18:00', guestCount: 20, venue: 'Home delivery', city: 'Bhopal', specialRequests: 'Eggless chocolate sponge, Paw Patrol theme', totalAmount: 1900, advanceAmount: 500, status: 'completed', paymentStatus: 'paid', packageName: '2 Kg Photo Print Cake' },
  { cI: 1, vI: 7, eventType: 'kids_party', eventDate: '2025-05-18', eventTime: '15:00', guestCount: 22, venue: '14 Palasia Road, Indore', city: 'Indore', specialRequests: 'Superhero theme, no horror elements, kids are 4–8 years', totalAmount: 4000, advanceAmount: 1500, status: 'completed', paymentStatus: 'paid', packageName: 'Fun Fiesta Package' },
  { cI: 2, vI: 10, eventType: 'birthday', eventDate: '2025-06-01', eventTime: '17:00', guestCount: 50, venue: 'Ramada Hotel Jaipur, Ballroom B', city: 'Jaipur', specialRequests: 'Royal Jaipur theme, gold and maroon palette for 60th birthday', totalAmount: 9000, advanceAmount: 3000, status: 'completed', paymentStatus: 'paid', packageName: 'Royal Jaipur Theme' },
  { cI: 4, vI: 14, eventType: 'birthday', eventDate: '2025-06-12', eventTime: '19:00', guestCount: 35, venue: 'Home terrace, Lajpat Nagar, Delhi', city: 'Delhi', specialRequests: 'Purple and silver neon theme for 25th birthday', totalAmount: 6000, advanceAmount: 2500, status: 'confirmed', paymentStatus: 'partial', packageName: 'Delhi Blast Birthday' },
  { cI: 9, vI: 0, eventType: 'anniversary', eventDate: '2025-07-14', eventTime: '20:00', guestCount: 15, venue: 'Rooftop, Block B, Arera Colony, Bhopal', city: 'Bhopal', specialRequests: 'Red and white roses theme, minimal balloons, more flowers', totalAmount: 11000, advanceAmount: 4000, status: 'confirmed', paymentStatus: 'partial', packageName: 'Premium Grand Setup' },
  { cI: 5, vI: 17, eventType: 'birthday', eventDate: '2025-07-20', eventTime: '18:00', guestCount: 40, venue: 'Building terrace, Andheri West, Mumbai', city: 'Mumbai', specialRequests: 'Bollywood retro theme — 90s vibes', totalAmount: 10000, advanceAmount: 4000, status: 'pending', paymentStatus: 'partial', packageName: 'Terrace Party Setup' },
  { cI: 7, vI: 6, eventType: 'house_party', eventDate: '2025-08-02', eventTime: '21:00', guestCount: 60, venue: 'Farmhouse, Bypass Road, Indore', city: 'Indore', specialRequests: 'Mix of Bollywood and hip-hop. No EDM please.', totalAmount: 8500, advanceAmount: 3000, status: 'pending', paymentStatus: 'partial', packageName: '5-Hour Premium Party' },
  { cI: 14, vI: 4, eventType: 'baby_shower', eventDate: '2025-08-10', eventTime: '14:00', guestCount: 35, venue: 'Society club house, Govindpura, Bhopal', city: 'Bhopal', specialRequests: 'No onion/garlic. Include a live bhel-puri counter if possible.', totalAmount: 11000, advanceAmount: 3500, status: 'pending', paymentStatus: 'partial', packageName: 'Party Spread (50 pax)' },
  { cI: 12, vI: 11, eventType: 'anniversary', eventDate: '2025-08-25', eventTime: '17:00', guestCount: 20, venue: 'Home, C-Scheme, Jaipur', city: 'Jaipur', specialRequests: 'Floral theme geode cake, lavender and white preferred', totalAmount: 3500, advanceAmount: 1200, status: 'pending', paymentStatus: 'partial', packageName: 'Geode / Mirror Glaze Cake' },
  { cI: 8, vI: 7, eventType: 'birthday', eventDate: '2025-09-05', eventTime: '16:00', guestCount: 18, venue: 'Sunshine Villa, Rau, Indore', city: 'Indore', specialRequests: 'Mix of ages 4–10. No extremely loud sounds.', totalAmount: 7000, advanceAmount: 2500, status: 'pending', paymentStatus: 'partial', packageName: 'Grand Entertainment Show' },
  { cI: 0, vI: 2, eventType: 'birthday', eventDate: '2025-09-15', eventTime: '15:00', guestCount: 40, venue: 'Clarks Inn, MP Nagar, Bhopal', city: 'Bhopal', specialRequests: 'Please ensure candid shots. Guest of honour is shy so don\'t put camera in their face.', totalAmount: 7500, advanceAmount: 3000, status: 'confirmed', paymentStatus: 'partial', packageName: 'Full Event Package' },
  { cI: 10, vI: 16, eventType: 'house_party', eventDate: '2025-09-27', eventTime: '20:00', guestCount: 55, venue: 'Farmhouse, Chattarpur, Delhi', city: 'Delhi', specialRequests: 'All Bollywood, no EDM. Mix of 90s and current hits.', totalAmount: 12000, advanceAmount: 4000, status: 'confirmed', paymentStatus: 'partial', packageName: 'Event Pro (6 hrs)' },
  { cI: 11, vI: 19, eventType: 'anniversary', eventDate: '2025-10-05', eventTime: '18:00', guestCount: 25, venue: 'Home, Bandra West, Mumbai', city: 'Mumbai', specialRequests: 'Tiramisu flavour cake, decor to match navy and gold theme', totalAmount: 4200, advanceAmount: 1500, status: 'pending', paymentStatus: 'partial', packageName: 'Celebration Tier Cake' },
  { cI: 6, vI: 8, eventType: 'baby_shower', eventDate: '2025-10-18', eventTime: '14:00', guestCount: 30, venue: 'Veda Banquet, MG Road, Indore', city: 'Indore', specialRequests: 'Gender-neutral theme. Pastel yellow and white preferred.', totalAmount: 9000, advanceAmount: 3500, status: 'pending', paymentStatus: 'partial', packageName: 'Story Package (Full Day)' },
  // ── Pune bookings ──────────────────────────────────────────
  { cI: 6, vI: 20, eventType: 'birthday', eventDate: '2025-10-25', eventTime: '18:00', guestCount: 45, venue: 'Rooftop, Tower B, Koregaon Park, Pune', city: 'Pune', specialRequests: 'Modern chic theme — rose gold and white', totalAmount: 7000, advanceAmount: 2500, status: 'confirmed', paymentStatus: 'partial', packageName: 'Modern Chic Package' },
  { cI: 1, vI: 22, eventType: 'kids_party', eventDate: '2025-11-02', eventTime: '15:00', guestCount: 20, venue: 'Society Clubhouse, Baner, Pune', city: 'Pune', specialRequests: 'Bluey theme. Kids are 4–8 years old.', totalAmount: 5500, advanceAmount: 2000, status: 'pending', paymentStatus: 'partial', packageName: 'Character Party Package' },
  { cI: 6, vI: 21, eventType: 'anniversary', eventDate: '2025-11-10', eventTime: '19:00', guestCount: 10, venue: 'Home, Koregaon Park, Pune', city: 'Pune', specialRequests: 'Surprise for wife — deliver at 7 PM sharp. Lavender naked cake.', totalAmount: 2800, advanceAmount: 1200, status: 'confirmed', paymentStatus: 'partial', packageName: 'Naked Rustic Cake' },
  // ── Hyderabad bookings ────────────────────────────────────
  { cI: 6, vI: 23, eventType: 'birthday', eventDate: '2025-11-18', eventTime: '19:00', guestCount: 80, venue: 'Ohri\'s Banquet, Banjara Hills, Hyderabad', city: 'Hyderabad', specialRequests: 'Grand Nawabi theme for 60th birthday. Gold and maroon palette.', totalAmount: 16000, advanceAmount: 6000, status: 'confirmed', paymentStatus: 'partial', packageName: 'Grand Nawabi Experience' },
  { cI: 7, vI: 24, eventType: 'house_party', eventDate: '2025-11-25', eventTime: '13:00', guestCount: 60, venue: 'Villa, Road No 45, Jubilee Hills, Hyderabad', city: 'Hyderabad', specialRequests: 'Full Hyderabadi non-veg menu. Include haleem if possible.', totalAmount: 18000, advanceAmount: 6000, status: 'pending', paymentStatus: 'partial', packageName: 'Party Spread (80 pax)' },
  { cI: 6, vI: 25, eventType: 'anniversary', eventDate: '2025-12-01', eventTime: '16:00', guestCount: 12, venue: 'Home + Heritage Location, Hyderabad', city: 'Hyderabad', specialRequests: '5th anniversary. Want Charminar area for outdoor portraits at golden hour.', totalAmount: 10000, advanceAmount: 4000, status: 'pending', paymentStatus: 'partial', packageName: 'Heritage Story Package' },
];

// ─── 5. BUNDLES ──────────────────────────────────────────
const RAW_BUNDLES = [
  {
    name: 'Birthday Starter Bundle',
    description: 'The perfect all-in-one package for a beautiful, fuss-free birthday celebration at home. Decoration, cake, and photos sorted in one booking.',
    eventType: 'birthday',
    coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Balloon & themed backdrop decoration (starter pack)' },
      { vendorCategory: 'bakery',       description: '2 kg photo print cake (custom message)' },
      { vendorCategory: 'photographer', description: '2 hours event photo coverage (150+ photos)' },
    ],
    includes: [
      'Balloon decoration with backdrop (50 balloons)',
      '2 kg custom photo print cake',
      '2-hour event photography',
      '150+ edited photos (online gallery)',
      'Happy Birthday banner & streamers',
      'Paper plates & party hats (10 sets)',
    ],
    originalPrice: 9500,
    discountedPrice: 7499,
    discount: 21,
    maxGuests: 30,
    duration: '4–5 hours total',
    isFeatured: true,
    bookingCount: 52,
  },
  {
    name: 'Kids Party Blast',
    description: 'Give your child the most memorable birthday ever with professional entertainment, themed decoration, and a spectacular cake. Perfect for ages 3–12.',
    eventType: 'kids_party',
    coverImage: 'https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Cartoon/superhero theme decoration' },
      { vendorCategory: 'magician',     description: '90-min magic + games + face painting show' },
      { vendorCategory: 'bakery',       description: 'Custom theme character cake (1.5 kg)' },
    ],
    includes: [
      'Cartoon theme decoration (100 balloons + backdrop)',
      '90-min magic show, games & face painting',
      'Balloon animals for all kids',
      'Custom theme character cake (1.5 kg)',
      'Return gift kits (up to 12 kids)',
      'Party hats & prop accessories',
    ],
    originalPrice: 11000,
    discountedPrice: 8999,
    discount: 18,
    maxGuests: 25,
    duration: '3–4 hours total',
    isFeatured: true,
    bookingCount: 38,
  },
  {
    name: 'Romantic Anniversary Package',
    description: 'Create an intimate, unforgettable romantic moment for your anniversary. Soft lighting, beautiful flowers, and memories preserved in stunning photos.',
    eventType: 'anniversary',
    coverImage: 'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Romantic rose & balloon setup with fairy lights' },
      { vendorCategory: 'florist',      description: 'Fresh rose bouquet + 50 rose petals floor scatter' },
      { vendorCategory: 'photographer', description: '90-min couple photo + video session' },
    ],
    includes: [
      'Romantic balloon & rose decoration',
      'LED fairy lights canopy',
      'Fresh rose bouquet (30 stems)',
      '50 rose petals floor scatter',
      '90-min couple photo session',
      '3-min cinematic couple film',
      'Personalised message board',
      'Scented candles (6 pcs)',
    ],
    originalPrice: 9000,
    discountedPrice: 6999,
    discount: 22,
    maxGuests: 10,
    duration: '3–4 hours total',
    isFeatured: false,
    bookingCount: 31,
  },
  {
    name: 'Baby Shower Celebration',
    description: 'Welcome the little one with a beautifully styled baby shower. Soft pastel aesthetics, a gorgeous cake, and precious photos to relive forever.',
    eventType: 'baby_shower',
    coverImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Pastel theme balloon decoration' },
      { vendorCategory: 'bakery',       description: 'Baby shower theme cake (1.5 kg) + 12 cupcakes' },
      { vendorCategory: 'photographer', description: '2 hours maternity & event photography' },
    ],
    includes: [
      'Pastel theme balloon decoration (pink/blue/yellow)',
      'Baby shower theme cake (1.5 kg)',
      '12 themed cupcakes',
      '2-hour photo coverage + maternity portraits',
      'Gender reveal balloon box',
      '"It\'s a Boy/Girl" banner',
      'Nappy cake prop',
      'Party supplies (plates, cups, napkins)',
    ],
    originalPrice: 10000,
    discountedPrice: 7999,
    discount: 20,
    maxGuests: 40,
    duration: '4–5 hours total',
    isFeatured: false,
    bookingCount: 23,
  },
  {
    name: 'Premium Birthday Experience',
    description: 'Go all out for that landmark birthday — the one they\'ll talk about for years. Top-tier decoration, photography, DJ, and a spectacular cake all in one.',
    eventType: 'birthday',
    coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Premium grand decoration setup' },
      { vendorCategory: 'photographer', description: 'Full event + portrait cinematic coverage' },
      { vendorCategory: 'musician',     description: '4-hour DJ setup with sound & lights' },
      { vendorCategory: 'bakery',       description: '3-tier fondant custom cake' },
    ],
    includes: [
      'Premium balloon & floral decoration (200+ balloons)',
      'Custom 10×8 ft backdrop with LED surround',
      '5-hour event photography + cinematic film',
      '4-hour DJ with sound system + LED lights',
      '3-tier fondant cake (custom theme)',
      'Photo booth setup with props',
      'Fog machine effect',
    ],
    originalPrice: 35000,
    discountedPrice: 27999,
    discount: 20,
    maxGuests: 80,
    duration: '6–7 hours total',
    isFeatured: true,
    bookingCount: 14,
  },
  {
    name: 'House Party Starter',
    description: 'Everything you need for a great house party — decoration, music, and great food — at a price that leaves budget for the drinks!',
    eventType: 'house_party',
    coverImage: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Party theme balloon & light decoration' },
      { vendorCategory: 'musician',     description: '3-hour DJ setup' },
      { vendorCategory: 'caterer',      description: 'Snack pack for 30 guests' },
    ],
    includes: [
      'Balloon & string light decoration',
      '3-hour DJ set with sound & LED',
      'Snack spread for 30 guests (5 items)',
      'Soft drinks',
      'Themed photo wall backdrop',
      'Disposable crockery set',
    ],
    originalPrice: 14000,
    discountedPrice: 10999,
    discount: 21,
    maxGuests: 30,
    duration: '4–5 hours total',
    isFeatured: false,
    bookingCount: 19,
  },
  {
    name: 'Office Celebration Pack',
    description: 'Professional and festive office party package covering decor, catering, and photography — ideal for birthdays, farewells, and work anniversaries.',
    eventType: 'office_celebration',
    coverImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Professional yet festive office decoration' },
      { vendorCategory: 'caterer',      description: 'Snack + cake spread for 30 employees' },
      { vendorCategory: 'bakery',       description: 'Custom office theme cake (2 kg)' },
    ],
    includes: [
      'Office party balloon decoration',
      'Branded/custom cake (2 kg)',
      'Snack spread for 30 (samosa, sandwich, biryani)',
      'Cold drinks',
      'Disposable plates & napkins',
      '"Thank You / Happy Birthday / Farewell" banner',
    ],
    originalPrice: 9000,
    discountedPrice: 6999,
    discount: 22,
    maxGuests: 30,
    duration: '2–3 hours total',
    isFeatured: false,
    bookingCount: 16,
  },
  {
    name: 'Grand Wedding Anniversary',
    description: 'Celebrate the love story that started it all. A grand, romantic event-level anniversary experience with all the trimmings.',
    eventType: 'anniversary',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Grand romantic decoration with flower wall' },
      { vendorCategory: 'florist',      description: 'Full venue floral décor with centrepieces' },
      { vendorCategory: 'photographer', description: 'Full-day cinematic coverage with drone' },
      { vendorCategory: 'caterer',      description: 'Dinner catering for 50 guests' },
    ],
    includes: [
      'Grand balloon + floral decoration',
      'Full venue floral décor (8 centrepieces + arch)',
      'Flower wall photo backdrop',
      'Full-day photography + cinematic film + drone',
      '3-course dinner for 50 guests',
      'Personalized anniversary video montage',
      'Floral couple centrepiece',
    ],
    originalPrice: 55000,
    discountedPrice: 42999,
    discount: 22,
    maxGuests: 50,
    duration: '8–9 hours total',
    isFeatured: true,
    bookingCount: 8,
  },
  {
    name: 'Toddler Milestone Package',
    description: 'Capture and celebrate your baby\'s first birthday in the most magical way — a gentle, age-appropriate celebration with cake smash photography.',
    eventType: 'birthday',
    coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Soft, gentle 1st birthday decoration' },
      { vendorCategory: 'bakery',       description: 'Smash cake + full cake combo' },
      { vendorCategory: 'photographer', description: 'Milestone + cake smash photo session' },
    ],
    includes: [
      'Soft pastel balloon decoration',
      '"ONE" milestone backdrop',
      '1 smash cake + 1 kg display cake',
      '3-hour birthday photography',
      'Cake smash session',
      '200+ edited photos in 4 days',
      '3-min milestone film',
      'Printed 4×6 memory cards (10 pcs)',
    ],
    originalPrice: 14000,
    discountedPrice: 10999,
    discount: 21,
    maxGuests: 20,
    duration: '4 hours total',
    isFeatured: false,
    bookingCount: 27,
  },
  {
    name: 'Jaipur Royal Heritage Party',
    description: 'An exclusive Jaipur-special bundle celebrating the Pink City\'s rich heritage. Marigold décor, Rajasthani thali catering, and royal photography.',
    eventType: 'house_party',
    city: 'Jaipur',
    coverImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80',
    services: [
      { vendorCategory: 'decorator',    description: 'Royal Rajasthani decoration (marigold + mirror work)' },
      { vendorCategory: 'caterer',      description: 'Rajasthani thali for 60 guests' },
      { vendorCategory: 'photographer', description: 'Royal theme photo coverage' },
    ],
    includes: [
      'Royal Jaipur decoration (marigolds, lanterns, mirror-work backdrop)',
      'Rajasthani thali for 60 guests (dal baati + gatte + halwa)',
      'Live chaat counter',
      '4-hour royal-themed photography',
      '5-min Rajasthani-style film edit',
      'Entry marigold arch',
      'Welcome Rangoli (6×6 ft)',
    ],
    originalPrice: 32000,
    discountedPrice: 24999,
    discount: 22,
    maxGuests: 60,
    duration: '6 hours total',
    city: 'Jaipur',
    isFeatured: false,
    bookingCount: 11,
  },
];

// ============================================================
//  SEED EXECUTION
// ============================================================
async function seed() {
  await connect();
  console.log('\n🗑️  Clearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Vendor.deleteMany({}),
    Review.deleteMany({}),
    Booking.deleteMany({}),
    Bundle.deleteMany({}),
  ]);
  console.log('✅  Collections cleared.\n');

  // ── 1. ADMIN ────────────────────────────────────────────
  const admin = await User.create({
    name: 'CelebrateEasy Admin',
    email: 'admin@celebrateeasy.com',
    password: 'admin123',
    phone: '+91 99999 00001',
    role: 'admin',
    city: 'Bhopal',
  });
  console.log(`✅  Admin created: ${admin.email}`);

  // ── 2. CUSTOMERS ────────────────────────────────────────
  const customers = await Promise.all(
    RAW_CUSTOMERS.map((c) =>
      User.create({ ...c, password: 'user123', role: 'customer' })
    )
  );
  console.log(`✅  ${customers.length} customers created.`);

  // ── 3. VENDOR USERS ─────────────────────────────────────
  const vendorUsers = await Promise.all(
    RAW_VENDOR_USERS.map((v) =>
      User.create({ ...v, password: 'vendor123', role: 'vendor' })
    )
  );
  console.log(`✅  ${vendorUsers.length} vendor user accounts created.`);

  // ── 4. VENDOR PROFILES ──────────────────────────────────
  const vendors = await Promise.all(
    RAW_VENDORS.map(({ userIndex, ...rest }) =>
      Vendor.create({ ...rest, user: vendorUsers[userIndex]._id })
    )
  );
  console.log(`✅  ${vendors.length} vendor profiles created.`);

  // ── 5. REVIEWS ──────────────────────────────────────────
  const reviews = await Promise.all(
    RAW_REVIEWS.map(({ vI, cI, ...rest }) =>
      Review.create({
        ...rest,
        vendor: vendors[vI]._id,
        customer: customers[cI]._id,
      })
    )
  );
  console.log(`✅  ${reviews.length} reviews created.`);

  // ── 6. BOOKINGS ─────────────────────────────────────────
  const bookings = await Promise.all(
    RAW_BOOKINGS.map(({ cI, vI, packageName, ...rest }) =>
      Booking.create({
        ...rest,
        customer: customers[cI]._id,
        vendor: vendors[vI]._id,
        package: packageName
          ? {
              name: packageName,
              price: rest.totalAmount,
              includes: [],
            }
          : undefined,
      })
    )
  );
  console.log(`✅  ${bookings.length} bookings created.`);

  // ── 7. BUNDLES ──────────────────────────────────────────
  const bundles = await Bundle.insertMany(
    RAW_BUNDLES.map((b) => ({ ...b, isActive: true }))
  );
  console.log(`✅  ${bundles.length} bundles created.`);

  // ── 8. UPDATE VENDOR RATINGS from Reviews ───────────────
  for (const vendor of vendors) {
    const vendorReviews = reviews.filter(
      (r) => r.vendor.toString() === vendor._id.toString()
    );
    if (vendorReviews.length > 0) {
      const avg =
        vendorReviews.reduce((s, r) => s + r.rating, 0) / vendorReviews.length;
      await Vendor.findByIdAndUpdate(vendor._id, {
        rating: Math.round(avg * 10) / 10,
        reviewCount: vendorReviews.length,
      });
    }
  }
  console.log('✅  Vendor ratings updated from review data.');

  // ── SUMMARY ─────────────────────────────────────────────
  console.log('\n' + '='.repeat(55));
  console.log('🎉  DATABASE SEEDED SUCCESSFULLY!');
  console.log('='.repeat(55));
  console.log('\n📊  Summary:');
  console.log(`   👤  1 Admin`);
  console.log(`   🛍️   ${customers.length} Customers`);
  console.log(`   🏪  ${vendors.length} Vendors (${RAW_VENDOR_USERS.length} accounts)`);
  console.log(`   ⭐  ${reviews.length} Reviews`);
  console.log(`   📋  ${bookings.length} Bookings`);
  console.log(`   📦  ${bundles.length} Bundles`);
  console.log('\n🔑  Demo Login Credentials:');
  console.log('   Admin    → admin@celebrateeasy.com  / admin123');
  console.log('   Customer → rahul@user.com           / user123');
  console.log('   Customer → anjali@user.com          / user123');
  console.log('   Vendor   → priya@vendor.com         / vendor123');
  console.log('   Vendor   → djrohan@vendor.com       / vendor123');
  console.log('   Vendor   → magicmasti@vendor.com    / vendor123');
  console.log('   Vendor   → nawabi@vendor.com         / vendor123');
  console.log('   Vendor   → decordreams@vendor.com    / vendor123');
  console.log('\n🌆  Cities Covered: Bhopal, Indore, Jaipur, Delhi, Mumbai, Pune, Hyderabad');
  console.log('\n📂  Collections:');
  console.log('   users · vendors · reviews · bookings · bundles');
  console.log('='.repeat(55) + '\n');
  process.exit(0);
}

seed().catch((err) => {
  console.error('\n❌  Seed failed:', err.message);
  process.exit(1);
});