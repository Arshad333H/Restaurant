export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string // emoji used as a lightweight placeholder visual
  category: string
  dietary: string[] // e.g. 'spicy' | 'halal' | 'vegan'
  ingredients?: { id: string; name: string }[]
  extras?: { id: string; name: string; price: number }[]
}

export const categories = [
  'Starters',
  'Chicken',
  'Burgers',
  'Rice Plates',
  'Sides',
  'Drinks',
  'Desserts',
]

export const menuItems: MenuItem[] = [
  // ---------------- STARTERS ----------------
  {
    id: 'starter-1',
    name: 'Crispy Chicken Bites',
    description:
      'Bite-sized fried chicken tossed in your choice of seasoning, served with dipping sauce.',
    price: 6.99,
    image: '🍗',
    category: 'Starters',
    dietary: ['halal', 'spicy'],
    ingredients: [
      { id: 'chicken-bites', name: 'Fried Chicken Bites' },
      { id: 'seasoning', name: 'House Seasoning' },
      { id: 'dip', name: 'Dipping Sauce' },
    ],
    extras: [
      { id: 'ranch', name: 'Extra Ranch', price: 0.5 },
      { id: 'honey-mustard', name: 'Honey Mustard', price: 0.5 },
    ],
  },
  {
    id: 'starter-2',
    name: 'Loaded Fries',
    description:
      'Golden fries topped with melted cheese, house sauce, and crispy chicken crumble.',
    price: 7.49,
    image: '🍟',
    category: 'Starters',
    dietary: ['halal'],
    ingredients: [
      { id: 'fries', name: 'Golden Fries' },
      { id: 'cheese-sauce', name: 'Melted Cheese Sauce' },
      { id: 'chicken-crumble', name: 'Chicken Crumble' },
      { id: 'house-sauce', name: 'House Sauce Drizzle' },
    ],
    extras: [
      { id: 'jalapeno', name: 'Pickled Jalapeños', price: 0.5 },
      { id: 'bacon-bits', name: 'Bacon Bits', price: 1.0 },
    ],
  },
  {
    id: 'starter-3',
    name: 'Garden Salad',
    description:
      'Crisp mixed greens, cherry tomatoes, cucumber, and a light vinaigrette.',
    price: 5.99,
    image: '🥗',
    category: 'Starters',
    dietary: ['vegan'],
    ingredients: [
      { id: 'greens', name: 'Mixed Greens' },
      { id: 'tomato', name: 'Cherry Tomatoes' },
      { id: 'cucumber', name: 'Cucumber' },
      { id: 'vinaigrette', name: 'Light Vinaigrette' },
    ],
    extras: [
      { id: 'grilled-chicken', name: 'Add Grilled Chicken', price: 2.5 },
      { id: 'feta', name: 'Feta Cheese', price: 1.0 },
    ],
  },

  // ---------------- CHICKEN ----------------
  {
    id: 'chicken-1',
    name: 'Original Fried Chicken',
    description:
      'Our signature buttermilk-brined chicken, hand-breaded and fried to a golden crisp.',
    price: 9.99,
    image: '🍗',
    category: 'Chicken',
    dietary: ['halal'],
    ingredients: [
      { id: 'chicken', name: 'Buttermilk-Brined Chicken' },
      { id: 'breading', name: 'House Breading' },
    ],
    extras: [
      { id: 'extra-piece', name: 'Extra Piece', price: 2.0 },
      { id: 'dip-sauce', name: 'Dipping Sauce', price: 0.5 },
    ],
  },
  {
    id: 'chicken-2',
    name: 'Fire-Crisp Spicy Chicken',
    description:
      'Double-fried and tossed in our hottest signature sauce for those who dare.',
    price: 10.99,
    image: '🌶️',
    category: 'Chicken',
    dietary: ['halal', 'spicy'],
    ingredients: [
      { id: 'chicken', name: 'Double-Fried Chicken' },
      { id: 'fire-sauce', name: 'Fire Sauce Toss' },
    ],
    extras: [
      { id: 'extra-sauce', name: 'Extra Fire Sauce', price: 0.75 },
      { id: 'cooling-dip', name: 'Cooling Ranch Dip', price: 0.5 },
    ],
  },
  {
    id: 'chicken-3',
    name: 'Honey Butter Chicken',
    description:
      'Crispy fried chicken glazed in a sweet honey butter sauce.',
    price: 10.49,
    image: '🍯',
    category: 'Chicken',
    dietary: ['halal'],
    ingredients: [
      { id: 'chicken', name: 'Crispy Fried Chicken' },
      { id: 'honey-glaze', name: 'Honey Butter Glaze' },
    ],
    extras: [
      { id: 'extra-glaze', name: 'Extra Honey Butter', price: 0.6 },
    ],
  },
  {
    id: 'chicken-4',
    name: 'Garlic Parmesan Wings',
    description:
      'Crispy wings tossed in a rich garlic parmesan sauce, finished with fresh herbs.',
    price: 9.49,
    image: '🍗',
    category: 'Chicken',
    dietary: ['halal'],
    ingredients: [
      { id: 'wings', name: 'Crispy Wings' },
      { id: 'garlic-parm', name: 'Garlic Parmesan Sauce' },
      { id: 'herbs', name: 'Fresh Herbs' },
    ],
    extras: [
      { id: 'extra-parm', name: 'Extra Parmesan', price: 0.75 },
    ],
  },

  // ---------------- BURGERS ----------------
  {
    id: 'burger-1',
    name: 'Fire-Crisp Chicken Sandwich',
    description:
      'Buttermilk-brined fillet, double-fried to order, stacked on a toasted brioche bun with house pickles and signature sauce.',
    price: 8.99,
    image: '🍔',
    category: 'Burgers',
    dietary: ['halal', 'spicy'],
    ingredients: [
      { id: 'bun', name: 'Brioche Bun' },
      { id: 'fillet', name: 'Crispy Chicken Fillet' },
      { id: 'pickles', name: 'Pickles' },
      { id: 'lettuce', name: 'Shredded Lettuce' },
      { id: 'mayo', name: 'Signature Mayo' },
    ],
    extras: [
      { id: 'cheese', name: 'Melted Cheddar', price: 0.75 },
      { id: 'bacon', name: 'Smoked Bacon', price: 1.5 },
      { id: 'jalapeno', name: 'Pickled Jalapeños', price: 0.5 },
      { id: 'extra-sauce', name: 'Extra Signature Sauce', price: 0.4 },
    ],
  },
  {
    id: 'burger-2',
    name: 'Classic Zinger Burger',
    description:
      'Crispy chicken fillet with lettuce, tomato, and creamy mayo on a soft sesame bun.',
    price: 8.49,
    image: '🍔',
    category: 'Burgers',
    dietary: ['halal'],
    ingredients: [
      { id: 'sesame-bun', name: 'Sesame Bun' },
      { id: 'fillet', name: 'Crispy Chicken Fillet' },
      { id: 'lettuce', name: 'Lettuce' },
      { id: 'tomato', name: 'Tomato' },
      { id: 'mayo', name: 'Creamy Mayo' },
    ],
    extras: [
      { id: 'cheese', name: 'Cheese Slice', price: 0.75 },
      { id: 'onion-rings', name: 'Onion Rings Topper', price: 1.2 },
    ],
  },
  {
    id: 'burger-3',
    name: 'BBQ Smokehouse Burger',
    description:
      'Grilled chicken breast, smoky BBQ sauce, crispy onions, and melted cheddar.',
    price: 9.49,
    image: '🍔',
    category: 'Burgers',
    dietary: ['halal'],
    ingredients: [
      { id: 'bun', name: 'Toasted Bun' },
      { id: 'grilled-chicken', name: 'Grilled Chicken Breast' },
      { id: 'bbq-sauce', name: 'Smoky BBQ Sauce' },
      { id: 'crispy-onions', name: 'Crispy Onions' },
      { id: 'cheddar', name: 'Melted Cheddar' },
    ],
    extras: [
      { id: 'extra-bbq', name: 'Extra BBQ Sauce', price: 0.4 },
      { id: 'bacon', name: 'Smoked Bacon', price: 1.5 },
    ],
  },

  // ---------------- RICE PLATES ----------------
  {
    id: 'rice-1',
    name: 'Chicken Biryani Plate',
    description:
      'Fragrant basmati rice layered with spiced chicken, herbs, and caramelized onions.',
    price: 11.99,
    image: '🍛',
    category: 'Rice Plates',
    dietary: ['halal', 'spicy'],
    ingredients: [
      { id: 'basmati', name: 'Basmati Rice' },
      { id: 'spiced-chicken', name: 'Spiced Chicken' },
      { id: 'onions', name: 'Caramelized Onions' },
      { id: 'herbs', name: 'Fresh Herbs' },
    ],
    extras: [
      { id: 'raita', name: 'Raita Side', price: 1.0 },
      { id: 'extra-chicken', name: 'Extra Chicken', price: 2.5 },
    ],
  },
  {
    id: 'rice-2',
    name: 'Grilled Chicken & Rice Bowl',
    description:
      'Grilled chicken over seasoned rice with fresh vegetables and garlic sauce.',
    price: 10.49,
    image: '🍚',
    category: 'Rice Plates',
    dietary: ['halal'],
    ingredients: [
      { id: 'rice', name: 'Seasoned Rice' },
      { id: 'grilled-chicken', name: 'Grilled Chicken' },
      { id: 'veggies', name: 'Fresh Vegetables' },
      { id: 'garlic-sauce', name: 'Garlic Sauce' },
    ],
    extras: [
      { id: 'extra-sauce', name: 'Extra Garlic Sauce', price: 0.5 },
      { id: 'avocado', name: 'Sliced Avocado', price: 1.5 },
    ],
  },

  // ---------------- SIDES ----------------
  {
    id: 'side-1',
    name: 'Seasoned Fries',
    description: 'Crispy golden fries tossed in our signature seasoning blend.',
    price: 3.99,
    image: '🍟',
    category: 'Sides',
    dietary: ['vegan', 'halal'],
    ingredients: [
      { id: 'fries', name: 'Golden Fries' },
      { id: 'seasoning', name: 'Signature Seasoning' },
    ],
    extras: [{ id: 'cheese-sauce', name: 'Cheese Sauce Dip', price: 0.75 }],
  },
  {
    id: 'side-2',
    name: 'Mac & Cheese',
    description: 'Creamy, cheesy mac topped with a crispy breadcrumb crust.',
    price: 4.49,
    image: '🧀',
    category: 'Sides',
    dietary: ['halal'],
    ingredients: [
      { id: 'macaroni', name: 'Macaroni' },
      { id: 'cheese-sauce', name: 'Cheese Sauce' },
      { id: 'breadcrumb', name: 'Breadcrumb Crust' },
    ],
    extras: [{ id: 'bacon-bits', name: 'Bacon Bits', price: 1.0 }],
  },
  {
    id: 'side-3',
    name: 'Coleslaw',
    description: 'Fresh, creamy coleslaw made in-house daily.',
    price: 2.99,
    image: '🥬',
    category: 'Sides',
    dietary: ['vegan', 'halal'],
    ingredients: [
      { id: 'cabbage', name: 'Shredded Cabbage' },
      { id: 'carrot', name: 'Carrot' },
      { id: 'dressing', name: 'Creamy Dressing' },
    ],
  },

  // ---------------- DRINKS ----------------
  {
    id: 'drink-1',
    name: 'Fresh Lemonade',
    description: 'Hand-squeezed lemonade, lightly sweetened and ice-cold.',
    price: 3.49,
    image: '🍋',
    category: 'Drinks',
    dietary: ['vegan', 'halal'],
    ingredients: [
      { id: 'lemon', name: 'Fresh Lemon Juice' },
      { id: 'sweetener', name: 'Light Sweetener' },
      { id: 'ice', name: 'Ice' },
    ],
    extras: [{ id: 'mint', name: 'Fresh Mint', price: 0.3 }],
  },
  {
    id: 'drink-2',
    name: 'Mango Lassi',
    description: 'Creamy yogurt-based mango drink, a refreshing classic.',
    price: 4.29,
    image: '🥭',
    category: 'Drinks',
    dietary: ['halal'],
    ingredients: [
      { id: 'mango', name: 'Mango Pulp' },
      { id: 'yogurt', name: 'Yogurt' },
      { id: 'ice', name: 'Ice' },
    ],
  },
  {
    id: 'drink-3',
    name: 'Soft Drink',
    description: 'Choice of cola, lemon-lime, or root beer.',
    price: 2.49,
    image: '🥤',
    category: 'Drinks',
    dietary: ['vegan', 'halal'],
  },

  // ---------------- DESSERTS ----------------
  {
    id: 'dessert-1',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    price: 5.99,
    image: '🍫',
    category: 'Desserts',
    dietary: ['halal'],
    ingredients: [
      { id: 'cake', name: 'Chocolate Cake' },
      { id: 'ice-cream', name: 'Vanilla Ice Cream' },
    ],
    extras: [{ id: 'extra-scoop', name: 'Extra Scoop', price: 1.5 }],
  },
  {
    id: 'dessert-2',
    name: 'Baklava',
    description: 'Layers of flaky pastry, chopped nuts, and honey syrup.',
    price: 4.49,
    image: '🥮',
    category: 'Desserts',
    dietary: ['vegan', 'halal'],
    ingredients: [
      { id: 'pastry', name: 'Flaky Pastry' },
      { id: 'nuts', name: 'Chopped Nuts' },
      { id: 'honey', name: 'Honey Syrup' },
    ],
  },
  {
    id: 'dessert-3',
    name: 'Churros',
    description: 'Crispy cinnamon-sugar churros served with chocolate dipping sauce.',
    price: 4.99,
    image: '🥨',
    category: 'Desserts',
    dietary: ['vegan', 'halal'],
    ingredients: [
      { id: 'churros', name: 'Cinnamon Sugar Churros' },
      { id: 'choc-dip', name: 'Chocolate Dipping Sauce' },
    ],
  },
]