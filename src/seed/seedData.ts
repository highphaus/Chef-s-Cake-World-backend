import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, UserRole } from '../models/User.js';
import { Branch } from '../models/Branch.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Coupon } from '../models/Coupon.js';
import { Settings } from '../models/Settings.js';
import { EXCEL_SEED_PRODUCTS } from './excelSeedProducts.js';

dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/chefscakeworld';

export const seedDatabase = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to database for seeding...');

    // 1. Settings
    const existingSettings = await Settings.findOne();
    if (!existingSettings) {
      await Settings.create({
        businessName: "Chef's Cake World",
        tagline: 'Crafting Moments of Pure Bliss & Sweetness',
        email: 'contact@chefscakeworld.com',
        phone: '+91 98470 12345',
        whatsappNumber: '+91 98470 12345',
        address: 'Near KSRTC Bus Stand, Main Road, Attingal, Kerala 695101',
        gstNumber: '32AAAAA0000A1Z5',
        fssaiNumber: '11521000000123',
        socialLinks: {
          instagram: 'https://instagram.com/chefscakeworld',
          facebook: 'https://facebook.com/chefscakeworld',
          youtube: 'https://youtube.com/chefscakeworld'
        },
        announcementBar: {
          enabled: true,
          text: 'Special Celebration Offer: Get 10% OFF on all Birthday & Custom Designer Cakes! Use code: CHEF10',
          link: '/cakes'
        },
        taxRatePercent: 5,
        codEnabled: true,
        deliveryEnabled: true
      });
      console.log('[Seed] Settings initialized');
    }

    // 2. Super Admin User
    const existingAdmin = await User.findOne({ email: 'admin@chefscakeworld.com' });
    if (!existingAdmin) {
      await User.create({
        name: "Chef's Executive Director",
        email: 'admin@chefscakeworld.com',
        phone: '+91 98470 12345',
        password: 'AdminPassword@123',
        role: UserRole.SUPER_ADMIN,
        isActive: true
      });
      console.log('[Seed] Super Admin user created: admin@chefscakeworld.com / AdminPassword@123');
    }

    // 3. Total 7 Active Branches
    const branchesData = [
      {
        branchCode: 'CCW-KL-02',
        name: "Chef's Cake World, Ambalathinkara",
        address: 'Ambalathinkara, Kazhakootam',
        city: 'Kazhakootam',
        state: 'Kerala',
        pincode: '695582',
        phone: '+91 70252 17777',
        email: 'ambalathinkara@chefscakeworld.com',
        coordinates: { lat: 8.5721, lng: 76.8682 },
        serviceablePincodes: ['695582', '695581', '695583', '695584', '695585', '695586'],
        deliveryZones: [
          { pincode: '695582', deliveryFee: 40, estimatedDeliveryHours: 2, minOrderValue: 399 }
        ],
        openingHours: '09:00 AM - 11:00 PM',
        operatingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        image: '/Branches/Ambalathinkara.webp',
        isActive: true
      },
      {
        branchCode: 'CCW-KL-03',
        name: "Chef's Cake World, Kumarapuram",
        address: 'Kumarapuram, Medical College PO',
        city: 'Thiruvananthapuram',
        state: 'Kerala',
        pincode: '695011',
        phone: '+91 90722 22655',
        email: 'kumarapuram@chefscakeworld.com',
        coordinates: { lat: 8.5147, lng: 76.9284 },
        serviceablePincodes: ['695011', '695033', '695037', '695024', '695035', '695001', '695004', '695014', '695030'],
        deliveryZones: [
          { pincode: '695011', deliveryFee: 40, estimatedDeliveryHours: 2, minOrderValue: 399 }
        ],
        openingHours: '09:00 AM - 10:30 PM',
        operatingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        image: '/Branches/Kumarapuram.jpg',
        isActive: true
      },
      {
        branchCode: 'CCW-KL-04',
        name: "Chef's Cake World, Ulloor",
        address: 'Ulloor Junction, Medical College Road',
        city: 'Thiruvananthapuram',
        state: 'Kerala',
        pincode: '695011',
        phone: '+91 80866 66207',
        email: 'ulloor@chefscakeworld.com',
        coordinates: { lat: 8.5303, lng: 76.9208 },
        serviceablePincodes: ['695011', '695017', '695015', '695016', '695081', '695044', '695031', '695005'],
        deliveryZones: [
          { pincode: '695011', deliveryFee: 40, estimatedDeliveryHours: 2, minOrderValue: 399 }
        ],
        openingHours: '09:00 AM - 10:30 PM',
        operatingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        image: '/Branches/Ulloor.webp',
        isActive: true
      },
      {
        branchCode: 'CCW-KL-05',
        name: "Chef's Cake World, Vattappara",
        address: 'Main Road, Vattappara',
        city: 'Thiruvananthapuram',
        state: 'Kerala',
        pincode: '695028',
        phone: '+91 97458 41777',
        email: 'vattappara@chefscakeworld.com',
        coordinates: { lat: 8.6015, lng: 76.9537 },
        serviceablePincodes: ['695028', '695043', '695561', '695541', '695542', '695562'],
        deliveryZones: [
          { pincode: '695028', deliveryFee: 40, estimatedDeliveryHours: 2, minOrderValue: 399 }
        ],
        openingHours: '09:00 AM - 10:30 PM',
        operatingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        image: '/Branches/Vattapaara.webp',
        isActive: true
      },
      {
        branchCode: 'CCW-KL-06',
        name: "Chef's Cake World, Vetturoad",
        address: 'Vetturoad Junction, Kaniyapuram, Kazhakootam',
        city: 'Kazhakootam',
        state: 'Kerala',
        pincode: '695301',
        phone: '+91 89210 29932',
        email: 'vetturoad@chefscakeworld.com',
        coordinates: { lat: 8.583323, lng: 76.8626016 },
        serviceablePincodes: ['695301', '695582', '695316', '695584', '695589', '695302'],
        deliveryZones: [
          { pincode: '695301', deliveryFee: 40, estimatedDeliveryHours: 2, minOrderValue: 399 }
        ],
        openingHours: '09:00 AM - 11:00 PM',
        operatingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        image: '/Branches/Vettu%20road.webp',
        imageZoomOut: true,
        isActive: true
      },
      {
        branchCode: 'CCW-KL-07',
        name: "Chef's Cake World, Attingal",
        address: 'Near KSRTC Bus Stand, Main Road, Attingal',
        city: 'Attingal',
        state: 'Kerala',
        pincode: '695101',
        phone: '+91 98479 60677',
        email: 'attingal@chefscakeworld.com',
        coordinates: { lat: 8.6965, lng: 76.8142 },
        serviceablePincodes: ['695101', '695102', '695103', '695104', '695105', '695605', '695606', '695601', '695304', '695306', '695308', '695309'],
        deliveryZones: [
          { pincode: '695101', deliveryFee: 49, estimatedDeliveryHours: 2, minOrderValue: 499 }
        ],
        openingHours: '09:00 AM - 10:30 PM',
        operatingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        image: '/hero section/389b2411a02123d77893478f9f904dee.jpg',
        isActive: true
      },
      {
        branchCode: 'CCW-KL-09',
        name: "Chef's Cake World, Keezhthonnakkal",
        address: 'Keezhthonnakkal Junction, NH66, Mangalapuram',
        city: 'Thiruvananthapuram',
        state: 'Kerala',
        pincode: '695317',
        phone: '+91 89210 29932',
        email: 'keezhthonnakkal@chefscakeworld.com',
        coordinates: { lat: 8.6275, lng: 76.8542 },
        serviceablePincodes: ['695317', '695316', '695302', '695313', '695305'],
        deliveryZones: [
          { pincode: '695317', deliveryFee: 45, estimatedDeliveryHours: 2, minOrderValue: 399 }
        ],
        openingHours: '09:00 AM - 10:30 PM',
        operatingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        image: '/Branches/Keezhthonnakkal.webp',
        isActive: true
      }
    ];

    await Branch.updateMany({ branchCode: { $in: ['CCW-KL-01', 'CCW-KL-08'] } }, { isActive: false });
    for (const b of branchesData) {
      const savedBranch = await Branch.findOneAndUpdate({ branchCode: b.branchCode }, b, { upsert: true, new: true });
      const mgrEmail = b.email.toLowerCase();
      const existingMgr = await User.findOne({ email: mgrEmail });
      if (!existingMgr && savedBranch) {
        const shortName = b.name.replace(/^Chef's Cake World,\s*/i, '').trim();
        await User.create({
          name: `${shortName} Store Admin`,
          email: mgrEmail,
          phone: `+91 9000000${b.branchCode.slice(-2)}`.padEnd(13, '0'),
          password: 'Store@123',
          role: UserRole.BRANCH_MANAGER,
          branchId: savedBranch._id,
          branchCode: b.branchCode,
          isActive: true
        });
      }
    }
    console.log('[Seed] 7 Active Branches & Store Admins upserted');

    // 4. Categories
    const categoriesData = [
      {
        name: 'Fresh Cream',
        slug: 'fresh-cream',
        description: 'Classic bakery-fresh whipped dairy cream cakes.',
        image: '',
        displayOrder: 1,
        isActive: true
      },
      {
        name: 'Fruit Flavoured',
        slug: 'fruit-cakes',
        description: 'Fresh seasonal fruit and berry cakes with smooth light cream.',
        image: '',
        displayOrder: 2,
        isActive: true
      },
      {
        name: 'French Cheesecake',
        slug: 'cheesecakes',
        description: 'Rich, creamy French baked cheesecakes on crisp butter biscuit crust.',
        image: '',
        displayOrder: 3,
        isActive: true
      },
      {
        name: 'Premium Cakes',
        slug: 'premium-cakes',
        description: 'Signature Belgian dark chocolate, Biscoff, hazelnut, and celebration cakes.',
        image: '',
        displayOrder: 4,
        isActive: true
      },
      {
        name: 'Special Cakes',
        slug: 'special-cakes',
        description: 'Specialty handcrafted signature cakes with gourmet toppings.',
        image: '',
        displayOrder: 5,
        isActive: true
      },
      {
        name: 'New Cakes',
        slug: 'new-cakes',
        description: 'Chef-curated new creations including Kunafa, Caramel Feuilletine, and Fudge cakes.',
        image: '',
        displayOrder: 6,
        isActive: true
      },
      {
        name: 'Pies',
        slug: 'pies',
        description: 'Golden baked pies and flans with nuts, dates, chocolate, and butterscotch.',
        image: '',
        displayOrder: 7,
        isActive: true
      },
      {
        name: 'Birthday Cakes',
        slug: 'birthday-cakes',
        description: 'Vibrant handcrafted celebration cakes designed to turn birthdays into cherished memories.',
        image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?q=80&w=800&auto=format&fit=crop',
        displayOrder: 5,
        isActive: true
      },
      {
        name: 'Wedding Cakes',
        slug: 'wedding-cakes',
        description: 'Majestic tiered centerpieces baked with pure luxury and royal artistic aesthetics.',
        image: 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=800&auto=format&fit=crop',
        displayOrder: 2,
        isActive: true
      },
      {
        name: 'Anniversary Cakes',
        slug: 'anniversary-cakes',
        description: 'Exquisite romantic confections celebrating eternal love and heartfelt milestones.',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
        displayOrder: 3,
        isActive: true
      },
      {
        name: 'Chocolate Cakes',
        slug: 'chocolate-cakes',
        description: 'Decadent 70% dark Belgian truffle, ganache, and silky smooth Dutch chocolate indulgences.',
        image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=800&auto=format&fit=crop',
        displayOrder: 4,
        isActive: true
      },
      {
        name: 'Photo Cakes',
        slug: 'photo-cakes',
        description: 'Personalized edible sugar prints rendering your favorite moments in crystal clarity.',
        image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=800&auto=format&fit=crop',
        displayOrder: 5,
        isActive: true
      },
      {
        name: 'Designer Cakes',
        slug: 'designer-cakes',
        description: 'Sculpted fondant, floral artistry, metallic leafing and bespoke artistic creations.',
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop',
        displayOrder: 6,
        isActive: true
      },
      {
        name: "Kids' Cakes",
        slug: 'kids-cakes',
        description: 'Enchanting cartoon themes, superhero emblems, and playful colorful fantasy cakes.',
        image: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?q=80&w=800&auto=format&fit=crop',
        displayOrder: 7,
        isActive: true
      },
      {
        name: 'Eggless Delights',
        slug: 'eggless-cakes',
        description: '100% pure vegetarian, feather-light sponge cakes made with premium fresh dairy.',
        image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=800&auto=format&fit=crop',
        displayOrder: 8,
        isActive: true
      },
      {
        name: 'French Pastries',
        slug: 'pastries',
        description: 'Freshly made French pastries layered with Belgian chocolate, cheese, and fruit mousses.',
        image: '',
        displayOrder: 9,
        isActive: true
      },
      {
        name: 'Sweets & Desserts',
        slug: 'sweets-desserts',
        description: 'Fusion Indian sweets, Parisian macarons, authentic Italian tiramisu, and rich walnut brownies.',
        image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=800&auto=format&fit=crop',
        displayOrder: 10,
        isActive: true
      }
    ];

    const categoryMap: Record<string, mongoose.Types.ObjectId> = {};
    for (const c of categoriesData) {
      const cat = await Category.findOneAndUpdate({ slug: c.slug }, c, { upsert: true, new: true });
      categoryMap[c.slug] = cat._id as any;
    }
    console.log('[Seed] Categories upserted');

    // 5. Master Products (Synced from Chefs_Cake_World_Product_Price_List Excel)
    const excelSlugs = EXCEL_SEED_PRODUCTS.map((item) => item.slug);
    await Product.updateMany({ slug: { $nin: excelSlugs } }, { isActive: false });

    for (const item of EXCEL_SEED_PRODUCTS) {
      const catId = categoryMap[item.categorySlug] || categoryMap['premium-cakes'];
      await Product.findOneAndUpdate(
        { slug: item.slug },
        {
          name: item.name,
          slug: item.slug,
          description: item.description,
          category: catId,
          subcategorySlug: item.subcategorySlug,
          basePrice: item.basePrice,
          weightPrices: item.weightPrices,
          images: [],
          availableWeights: item.availableWeights,
          availableFlavours: item.availableFlavours,
          egglessAvailable: item.egglessAvailable,
          eggOptionAvailable: item.eggOptionAvailable,
          ingredients: item.ingredients,
          allergens: item.allergens,
          preparationTimeHours: item.preparationTimeHours,
          isBestSeller: item.isBestSeller,
          isFeatured: item.isFeatured,
          isActive: true,
          itemType: item.itemType,
          averageRating: item.averageRating,
          reviewCount: item.reviewCount
        },
        { upsert: true, new: true }
      );
    }
    console.log('[Seed] Excel Master Products upserted:', EXCEL_SEED_PRODUCTS.length);

    // 6. Promotional Coupons
    const couponsData = [
      {
        code: 'CHEF10',
        discountType: 'PERCENTAGE',
        discountValue: 10,
        minOrderValue: 499,
        maxDiscount: 200,
        expiryDate: new Date('2028-12-31'),
        usageLimit: 1000,
        isActive: true
      },
      {
        code: 'WELCOME50',
        discountType: 'FLAT',
        discountValue: 50,
        minOrderValue: 499,
        maxDiscount: 50,
        expiryDate: new Date('2028-12-31'),
        usageLimit: 500,
        isActive: true
      },
      {
        code: 'SWEET15',
        discountType: 'PERCENTAGE',
        discountValue: 15,
        minOrderValue: 999,
        maxDiscount: 350,
        expiryDate: new Date('2028-12-31'),
        usageLimit: 250,
        isActive: true
      }
    ];

    for (const cp of couponsData) {
      await Coupon.findOneAndUpdate({ code: cp.code }, cp, { upsert: true, new: true });
    }
    console.log('[Seed] Coupons upserted');

    console.log('[Seed] Seeding completed successfully!');
  } catch (error) {
    console.error('[Seed] Seeding failed:', error);
  } finally {
    await mongoose.disconnect();
  }
};

// Execute if run directly
if (process.argv[1] && process.argv[1].includes('seedData')) {
  seedDatabase();
}

