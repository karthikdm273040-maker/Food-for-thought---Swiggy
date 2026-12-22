import type { InstamartProduct } from '../types/campus';

const CORE_PAIRINGS: InstamartProduct[] = [
  {
    id: 'im-raita',
    name: 'Mint Boondi Raita Cup',
    category: 'Dairy & Bakery',
    unit: '150 g',
    price: 39,
    diet: 'veg',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=320&q=80',
    tags: ['biryani', 'cooling'],
  },
  {
    id: 'im-brownie',
    name: 'Warm Choco Fudge Brownie',
    category: 'Desserts & Ice Cream',
    unit: '90 g',
    price: 79,
    diet: 'veg',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=320&q=80',
    tags: ['dessert', 'bakery'],
  },
  {
    id: 'im-icecream',
    name: 'Madagascar Vanilla Ice Cream Tub',
    category: 'Desserts & Ice Cream',
    unit: '125 ml',
    price: 65,
    diet: 'veg',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=320&q=80',
    tags: ['dessert', 'icecream'],
  },
  {
    id: 'im-cola',
    name: 'Chilled Cola Can',
    category: 'Beverages',
    unit: '330 ml',
    price: 40,
    diet: 'veg',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=320&q=80',
    tags: ['beverage', 'soda'],
  },
  {
    id: 'im-garlicbread',
    name: 'Cheesy Garlic Breadsticks',
    category: 'Dairy & Bakery',
    unit: '4 pcs',
    price: 99,
    diet: 'veg',
    image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=320&q=80',
    tags: ['pizza', 'side'],
  },
  {
    id: 'im-fries',
    name: 'Salted Crinkle Fries Pack',
    category: 'Snacks & Chips',
    unit: '150 g',
    price: 85,
    diet: 'veg',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=320&q=80',
    tags: ['burger', 'side'],
  },
  {
    id: 'im-coffee',
    name: 'Madras Filter Coffee Bottle',
    category: 'Beverages',
    unit: '200 ml',
    price: 55,
    diet: 'veg',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=320&q=80',
    tags: ['south-indian', 'coffee'],
  },
];

const EXTRA_SEEDS: {
  cat: InstamartProduct['category'];
  img: string;
  names: string[];
  basePrice: number;
  unit: string;
}[] = [
  {
    cat: 'Beverages',
    img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=320&q=80',
    basePrice: 35,
    unit: '250 ml',
    names: [
      'Sparkling Lemon Fizz', 'Tender Coconut Water', 'Peach Iced Tea', 'Ginger Ale Can',
      'Mango Nectar Tetra', 'Cold Brew Black Coffee', 'Hazelnut Iced Latte', 'Masala Chaas Cup',
      'Rose Badam Milk', 'Berry Smoothie Bottle', 'Mint Mojito Cooler', 'Zero-Sugar Cola',
      'Electrolyte Orange Drink', 'Alphonso Mango Lassi', 'Classic Tonic Water', 'Apple Juice 200ml',
      'Guava Chilli Cooler', 'Matcha Oat Latte', 'Cranberry Sparkler', 'Salted Jeera Soda',
    ],
  },
  {
    cat: 'Desserts & Ice Cream',
    img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=320&q=80',
    basePrice: 55,
    unit: '100 g',
    names: [
      'Belgian Dark Chocolate Bar', 'Salted Caramel Ice Cream', 'Mango Sorbet Cup', 'Strawberry Cheesecake Cup',
      'Almond Crunch Chocobar', 'Gulab Jamun Tin (2 pcs)', 'Rasmalai Dessert Cup', 'Red Velvet Cupcake',
      'Hazelnut Praline Truffles', 'Cookies & Cream Tub', 'Tiramisu Jar', 'Kesar Pista Kulfi Stick',
      'Choco Chip Muffin', 'Walnut Fudge Square', 'Butterscotch Cone', 'Blueberry Yogurt Parfait',
      'Dark Choco Almond Bark', 'Mini Donut Box (2 pcs)', 'Caramel Custard Cup', 'Pista Badam Halwa Cup',
    ],
  },
  {
    cat: 'Snacks & Chips',
    img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=320&q=80',
    basePrice: 30,
    unit: '60 g',
    names: [
      'Peri-Peri Roasted Makhana', 'Sea Salt Kettle Chips', 'Masala Banana Chips', 'Cheese Nachos & Salsa',
      'Salted Cashews Pouch', 'Roasted Almonds Pack', 'Tandoori Soy Crisps', 'Classic Salted Popcorn',
      'Caramel Popcorn Tub', 'Peanut Butter Energy Bar', 'Oats & Cranberry Granola', 'Trail Mix Berry Pack',
      'Spicy Murukku Mini Pack', 'Garlic Sev Bhujia', 'Baked Ragi Chips', 'Pita Chips & Hummus Cup',
      'Dark Choco Rice Cakes', 'Chilli Lime Peanuts', 'Butter Khakhra Pack', 'Protein Crunch Bites',
    ],
  },
  {
    cat: 'Dairy & Bakery',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=320&q=80',
    basePrice: 45,
    unit: '200 g',
    names: [
      'Whole Wheat Sandwich Bread', 'French Butter Croissant', 'Multigrain Bagel Duo', 'Classic Paneer Cube 200g',
      'Greek Yogurt Strawberry', 'Greek Yogurt Honey', 'Toned Milk Carton 500ml', 'Almond Milk Unsweetened',
      'Salted Table Butter 100g', 'Cheddar Cheese Slices', 'Garlic Herb Cream Cheese', 'Pita Bread Pack (4 pcs)',
      'Chocolate Swirl Brioche', 'Cinnamon Raisin Bun', 'Focaccia Herb Loaf', 'Pav Buns (6 pcs)',
      'Classic Mayonnaise Squeeze', 'Tandoori Mayo Dip', 'Mint Coriander Chutney', 'Sriracha Chilli Sauce',
    ],
  },
  {
    cat: 'Dorm Essentials',
    img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=320&q=80',
    basePrice: 60,
    unit: '1 unit',
    names: [
      'USB-C Fast Charging Cable', 'A4 Ruled Exam Pad', 'Gel Pen Pack (5 pcs)', 'Highlighter Trio',
      'Sticky Notes Cube', 'Hand Sanitizer 100ml', 'Wet Wipes Mint Pack', 'Pocket Tissue Box',
      'Microfiber Glasses Cloth', 'AA Alkaline Batteries (4)', 'AAA Batteries (4)', 'Laundry Detergent Pods',
      'Fabric Refresh Spray', 'Mosquito Repellent Roll-On', 'Sunscreen SPF 50 Travel', 'Lip Balm Shea Butter',
      'Reusable Steel Straw Kit', 'Foldable Tote Bag',
    ],
  },
];

const GENERATED_PRODUCTS: InstamartProduct[] = EXTRA_SEEDS.flatMap((group, gIdx) =>
  group.names.map((name, nIdx) => ({
    id: `im-gen-${gIdx}-${nIdx}`,
    name,
    category: group.cat,
    unit: group.unit,
    price: group.basePrice + ((nIdx * 10) % 75),
    diet: group.cat === 'Dorm Essentials' ? undefined : 'veg',
    image: group.img,
    tags: [group.cat.toLowerCase()],
  }))
);

export const INSTAMART_CATALOG: InstamartProduct[] = [
  ...CORE_PAIRINGS,
  ...GENERATED_PRODUCTS,
];
