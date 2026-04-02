// Menu data extracted from Cafe Tesu's menu
// Categories with items, prices, and descriptions

export const menuCategories = [
  {
    id: "breakfast",
    name: "Breakfast",
    emoji: "🍳",
    items: [
      {
        name: "Roastie Toastie",
        price: 830,
        description: "In house roastie with sliced avo, sundried tomato and feta cream, arugula, olive relish. Optional poached egg.",
        recommended: true,
      },
      {
        name: "Chef's Breakfast Platter",
        price: 1290,
        description: "Scrambled eggs, chicken salami, sausages, cherry tomatoes, sautéed vegetables, scones with clotted cream and berry compote, baked beans, baby potatoes, bacon and two toasts.",
        recommended: true,
      },
      {
        name: "Tomato Shakshuka",
        price: 750,
        description: "Crispy sourdough bread, tomato, bell pepper, eggplant, nuts, poached eggs. Optional poached egg or burrata.",
      },
    ],
  },
  {
    id: "fiber-fuel",
    name: "Fiber & Fuel",
    emoji: "🥗",
    items: [
      {
        name: "Açaí Bowl",
        price: 650,
        description: "Blended açaí with granola, fresh berries, banana, coconut flakes and honey drizzle.",
        recommended: true,
      },
      {
        name: "Green Goddess Smoothie Bowl",
        price: 550,
        description: "Spinach, banana, mango, chia seeds, topped with fresh fruits and nuts.",
      },
    ],
  },
  {
    id: "eggs-to-order",
    name: "Eggs to Order",
    emoji: "🥚",
    items: [
      {
        name: "Classic Eggs Benedict",
        price: 690,
        description: "Poached eggs on English muffin with hollandaise sauce and choice of ham or smoked salmon.",
        recommended: true,
      },
      {
        name: "Truffle Scrambled Eggs",
        price: 590,
        description: "Free-range scrambled eggs with truffle oil, served on artisan sourdough toast.",
      },
    ],
  },
  {
    id: "between-bread",
    name: "Between the Bread",
    emoji: "🥪",
    items: [
      {
        name: "Portuguese Chicken Sandwich",
        price: 720,
        description: "Grilled peri-peri chicken with roasted peppers, lettuce, and garlic aioli on ciabatta.",
        recommended: true,
      },
      {
        name: "Smoked Salmon Bagel",
        price: 780,
        description: "Cream cheese, capers, red onion, and fresh dill on a toasted bagel.",
      },
    ],
  },
  {
    id: "small-plates",
    name: "Small Plates",
    emoji: "🍽️",
    items: [
      {
        name: "Truffle Sweet Potato Fries",
        price: 590,
        description: "Sprinkled with cajun spice.",
      },
      {
        name: "Truffle Fries",
        price: 590,
        description: "French fries tossed in truffle oil & herbs.",
        containsPork: true,
      },
      {
        name: "Bruschetta",
        price: 555,
        description: "Cherry tomato, bocconcini and rocket leaves / avocado guacamole, pickled pearl onions & feta.",
        recommended: true,
      },
    ],
  },
  {
    id: "soup",
    name: "Soup",
    emoji: "🍜",
    items: [
      {
        name: "Roasted Tomato Basil Soup",
        price: 450,
        description: "Classic roasted tomato soup with fresh basil, served with garlic bread.",
        recommended: true,
      },
      {
        name: "Thai Coconut Soup",
        price: 520,
        description: "Creamy coconut broth with lemongrass, galangal, mushrooms and fresh herbs.",
      },
    ],
  },
  {
    id: "dimsums",
    name: "Dimsums",
    emoji: "🥟",
    items: [
      {
        name: "Truffle Edamame Dumplings",
        price: 620,
        description: "Steamed dumplings with truffle-infused edamame filling.",
        recommended: true,
      },
      {
        name: "Chicken Crystal Dumplings",
        price: 580,
        description: "Delicate crystal skin dumplings with seasoned chicken filling.",
      },
    ],
  },
  {
    id: "large-plates",
    name: "Large Plates",
    emoji: "🍛",
    items: [
      {
        name: "Grilled Chicken Mediterranean",
        price: 890,
        description: "Herb-marinated chicken breast with roasted vegetables, hummus, and warm pita.",
        recommended: true,
      },
      {
        name: "Pan-Seared Sea Bass",
        price: 1150,
        description: "With saffron risotto, asparagus, and lemon butter sauce.",
      },
    ],
  },
  {
    id: "signature-bowls",
    name: "Signature Meal Bowls",
    emoji: "🥘",
    items: [
      {
        name: "Teriyaki Salmon Bowl",
        price: 950,
        description: "Glazed salmon with sushi rice, edamame, avocado, pickled ginger and sesame.",
        recommended: true,
      },
      {
        name: "Falafel Buddha Bowl",
        price: 680,
        description: "Crispy falafel, hummus, quinoa, roasted veggies, tahini drizzle.",
      },
    ],
  },
  {
    id: "thin-crust-pizza",
    name: "Thin Crust Pizza",
    emoji: "🍕",
    items: [
      {
        name: "Truffle Mushroom Pizza",
        price: 790,
        description: "Wild mushrooms, truffle oil, mozzarella, fresh thyme on thin crust.",
        recommended: true,
      },
      {
        name: "Margherita",
        price: 590,
        description: "San Marzano tomato sauce, fresh mozzarella, basil, extra virgin olive oil.",
      },
    ],
  },
  {
    id: "chefs-specials",
    name: "Chef's Specials",
    emoji: "👨‍🍳",
    items: [
      {
        name: "Lamb Shank Tagine",
        price: 1350,
        description: "Slow-cooked lamb shank with Moroccan spices, apricots, and couscous.",
        recommended: true,
      },
      {
        name: "Lobster Mac & Cheese",
        price: 1490,
        description: "Truffle-infused mac and cheese with lobster meat, topped with Parmesan crust.",
      },
    ],
  },
  {
    id: "desserts",
    name: "Dessert Collection",
    emoji: "🍰",
    items: [
      {
        name: "French Toast with Nutella Gelato",
        price: 680,
        description: "Thick toasted brioche slice topped with generous amount of nutella. Served with vanilla bean gelato & sweet almond slice & maple.",
        recommended: true,
      },
      {
        name: "Tiramisu",
        price: 550,
        description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream.",
      },
    ],
  },
  {
    id: "coffee-collective",
    name: "Coffee Collective",
    emoji: "☕",
    items: [
      {
        name: "Flat White",
        price: 280,
        description: "Double ristretto with velvety micro-foam milk.",
        recommended: true,
      },
      {
        name: "Pour Over",
        price: 350,
        description: "Single origin beans, hand-brewed pour over. Ask for today's selection.",
      },
      {
        name: "Spanish Latte",
        price: 320,
        description: "Espresso with sweetened condensed milk and steamed milk.",
      },
    ],
  },
  {
    id: "freshly-baked",
    name: "Freshly Baked",
    emoji: "🥐",
    items: [
      {
        name: "Butter Croissant",
        price: 240,
        description: "Flaky, golden, freshly baked every morning.",
      },
      {
        name: "Almond Croissant",
        price: 350,
        description: "Filled with almond cream and topped with sliced almonds.",
        recommended: true,
      },
      {
        name: "Blueberry Danish",
        price: 350,
        description: "Buttery danish pastry with blueberry compote.",
      },
      {
        name: "Pain au Chocolat",
        price: 350,
        description: "Classic French chocolate-filled pastry.",
      },
      {
        name: "Chocolate Muffin",
        price: 250,
        description: "Rich, moist chocolate muffin with dark chocolate chips.",
      },
      {
        name: "Blueberry Muffin",
        price: 250,
        description: "Soft muffin bursting with fresh blueberries.",
      },
      {
        name: "Date & Oats Muffin",
        price: 250,
        description: "Wholesome muffin with dates and rolled oats.",
      },
    ],
  },
];

// Featured items for homepage highlights
export const featuredItems = menuCategories
  .flatMap((cat) =>
    cat.items
      .filter((item) => item.recommended)
      .map((item) => ({ ...item, category: cat.name }))
  )
  .slice(0, 8);
