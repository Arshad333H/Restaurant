export interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  category: string
  image: string
  dietary: string[]
  defaultIngredients: string[]
  extras: { name: string; price: number }[]
}

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: 1,
    name: 'Crispy Chicken Wings',
    description: 'Golden fried wings tossed in our signature sauce',
    price: 8.99,
    category: 'Starters',
    image: '🍗',
    dietary: ['spicy', 'halal'],
    defaultIngredients: ['chicken', 'flour coating', 'spices'],
    extras: [
      { name: 'Extra sauce', price: 0.50 },
      { name: 'Blue cheese dip', price: 1.00 },
    ],
  },
  {
    id: 2,
    name: 'Samosa Box',
    description: 'Crispy fried pastries with spiced potato filling',
    price: 5.99,
    category: 'Starters',
    image: '🌯',
    dietary: ['halal', 'vegan'],
    defaultIngredients: ['pastry', 'potatoes', 'peas', 'spices'],
    extras: [
      { name: 'Extra mint chutney', price: 0.50 },
      { name: 'Tamarind sauce', price: 0.50 },
    ],
  },
  {
    id: 3,
    name: 'Chicken Tenders',
    description: 'Hand-breaded chicken strips, crispy and tender',
    price: 7.99,
    category: 'Starters',
    image: '🍗',
    dietary: ['spicy', 'halal'],
    defaultIngredients: ['chicken breast', 'breading', 'seasonings'],
    extras: [
      { name: 'Honey mustard', price: 0.50 },
      { name: 'BBQ sauce', price: 0.50 },
    ],
  },

  // Chicken
  {
    id: 4,
    name: 'Spicy Fried Chicken',
    description: 'Our signature crispy chicken with bold spices',
    price: 12.99,
    category: 'Chicken',
    image: '🍗',
    dietary: ['spicy', 'halal'],
    defaultIngredients: ['chicken', 'flour', 'cayenne', 'paprika', 'garlic'],
    extras: [
      { name: 'Side of gravy', price: 0.75 },
      { name: 'Hot sauce drizzle', price: 0.50 },
    ],
  },
  {
    id: 5,
    name: 'Garlic Herb Chicken',
    description: 'Succulent chicken infused with aromatic herbs',
    price: 13.99,
    category: 'Chicken',
    image: '🌿',
    dietary: ['halal'],
    defaultIngredients: ['chicken', 'garlic', 'rosemary', 'thyme'],
    extras: [
      { name: 'Lemon wedge', price: 0.25 },
      { name: 'Herb butter', price: 1.00 },
    ],
  },
  {
    id: 6,
    name: 'Tandoori Chicken',
    description: 'Traditional tandoori-style marinated and grilled chicken',
    price: 14.99,
    category: 'Chicken',
    image: '🌶️',
    dietary: ['halal'],
    defaultIngredients: ['chicken', 'yogurt', 'tandoori spices', 'ginger', 'garlic'],
    extras: [
      { name: 'Cucumber raita', price: 0.75 },
      { name: 'Lime pickle', price: 0.50 },
    ],
  },

  // Burgers
  {
    id: 7,
    name: 'Spicy Chicken Burger',
    description: 'Crispy fried chicken patty with fresh toppings',
    price: 10.99,
    category: 'Burgers',
    image: '🍔',
    dietary: ['spicy', 'halal'],
    defaultIngredients: ['fried chicken patty', 'lettuce', 'tomato', 'pickles', 'spicy mayo'],
    extras: [
      { name: 'Extra cheese', price: 0.50 },
      { name: 'Bacon', price: 1.50 },
      { name: 'Avocado', price: 1.00 },
    ],
  },
  {
    id: 8,
    name: 'Halal Beef Burger',
    description: 'Premium halal beef with traditional toppings',
    price: 11.99,
    category: 'Burgers',
    image: '🍔',
    dietary: ['halal'],
    defaultIngredients: ['halal beef patty', 'lettuce', 'tomato', 'onion', 'special sauce'],
    extras: [
      { name: 'Double patty', price: 2.00 },
      { name: 'Caramelized onions', price: 0.75 },
    ],
  },

  // Rice Plates
  {
    id: 9,
    name: 'Chicken Biryani Rice Plate',
    description: 'Fragrant basmati rice with tender chicken and spices',
    price: 11.99,
    category: 'Rice Plates',
    image: '🍘',
    dietary: ['halal'],
    defaultIngredients: ['basmati rice', 'chicken', 'saffron', 'cardamom', 'bay leaf'],
    extras: [
      { name: 'Fried onions', price: 0.50 },
      { name: 'Extra chicken', price: 2.00 },
    ],
  },
  {
    id: 10,
    name: 'Halal Shawarma Rice',
    description: 'Seasoned meat over rice with vegetables',
    price: 10.99,
    category: 'Rice Plates',
    image: '🍚',
    dietary: ['halal'],
    defaultIngredients: ['rice', 'shawarma meat', 'peppers', 'onions', 'garlic sauce'],
    extras: [
      { name: 'Hummus', price: 0.75 },
      { name: 'Extra meat', price: 2.50 },
    ],
  },
  {
    id: 11,
    name: 'Spiced Butter Chicken Rice',
    description: 'Creamy butter chicken over fragrant rice',
    price: 12.99,
    category: 'Rice Plates',
    image: '🍛',
    dietary: ['halal'],
    defaultIngredients: ['rice', 'butter chicken curry', 'cream', 'tomatoes'],
    extras: [
      { name: 'Naan bread', price: 1.50 },
      { name: 'Yogurt raita', price: 0.75 },
    ],
  },

  // Sides
  {
    id: 12,
    name: 'French Fries',
    description: 'Crispy golden fries with seasoning',
    price: 3.99,
    category: 'Sides',
    image: '🍟',
    dietary: ['vegan'],
    defaultIngredients: ['potatoes', 'oil', 'salt'],
    extras: [
      { name: 'Cheese sauce', price: 0.75 },
      { name: 'Garlic mayo', price: 0.50 },
    ],
  },
  {
    id: 13,
    name: 'Garlic Naan',
    description: 'Soft Indian bread with garlic butter',
    price: 2.99,
    category: 'Sides',
    image: '🥖',
    dietary: ['halal', 'vegan'],
    defaultIngredients: ['flour', 'garlic', 'butter'],
    extras: [
      { name: 'Extra garlic', price: 0.25 },
      { name: 'Herbs blend', price: 0.50 },
    ],
  },
  {
    id: 14,
    name: 'Mixed Vegetable Curry',
    description: 'Seasonal vegetables in aromatic spiced sauce',
    price: 4.99,
    category: 'Sides',
    image: '🥬',
    dietary: ['vegan', 'halal'],
    defaultIngredients: ['mixed vegetables', 'coconut milk', 'spices'],
    extras: [
      { name: 'Extra coconut', price: 0.50 },
    ],
  },

  // Drinks
  {
    id: 15,
    name: 'Mango Lassi',
    description: 'Creamy yogurt drink with fresh mango',
    price: 4.99,
    category: 'Drinks',
    image: '🥤',
    dietary: ['halal', 'vegan'],
    defaultIngredients: ['yogurt', 'mango', 'sugar', 'cardamom'],
    extras: [
      { name: 'Extra mango', price: 0.50 },
    ],
  },
  {
    id: 16,
    name: 'Masala Chai',
    description: 'Traditional spiced tea with milk',
    price: 2.99,
    category: 'Drinks',
    image: '☕',
    dietary: ['halal'],
    defaultIngredients: ['tea', 'milk', 'spices'],
    extras: [
      { name: 'Extra honey', price: 0.25 },
    ],
  },
  {
    id: 17,
    name: 'Iced Mint Lemonade',
    description: 'Refreshing lemonade with fresh mint',
    price: 3.99,
    category: 'Drinks',
    image: '🍋',
    dietary: ['vegan', 'halal'],
    defaultIngredients: ['lemon', 'water', 'sugar', 'mint'],
    extras: [],
  },

  // Desserts
  {
    id: 18,
    name: 'Gulab Jamun',
    description: 'Soft milk solids in sweet syrup',
    price: 4.99,
    category: 'Desserts',
    image: '🍮',
    dietary: ['halal'],
    defaultIngredients: ['milk solids', 'sugar syrup', 'cardamom'],
    extras: [
      { name: 'Pistachio topping', price: 0.75 },
    ],
  },
  {
    id: 19,
    name: 'Kheer Rice Pudding',
    description: 'Creamy rice pudding with nuts and spices',
    price: 5.99,
    category: 'Desserts',
    image: '🍚',
    dietary: ['halal'],
    defaultIngredients: ['rice', 'milk', 'condensed milk', 'cardamom', 'almonds'],
    extras: [
      { name: 'Extra nuts', price: 0.50 },
    ],
  },
  {
    id: 20,
    name: 'Mango Sorbet',
    description: 'Refreshing frozen mango dessert',
    price: 3.99,
    category: 'Desserts',
    image: '🍨',
    dietary: ['vegan', 'halal'],
    defaultIngredients: ['mango', 'sugar', 'ice'],
    extras: [],
  },
]

export const categories = ['Starters', 'Chicken', 'Burgers', 'Rice Plates', 'Sides', 'Drinks', 'Desserts']
