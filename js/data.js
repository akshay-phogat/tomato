// ============================================================
//  TOMATO — Restaurant & Menu Data
// ============================================================

const restaurants = [
  {
    id: 1,
    name: "Burger Barn",
    cuisine: "American, Burgers",
    category: "burger",
    rating: 4.5,
    reviews: 1240,
    deliveryTime: "20-30 min",
    deliveryFee: 29,
    minOrder: 199,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=1200&q=80",
    tags: ["Bestseller", "Trending"],
    address: "12, MG Road, Connaught Place, New Delhi",
    discount: "20% OFF upto ₹100",
    isOpen: true,
    menu: [
      { id: 101, name: "Classic Smash Burger", desc: "Double beef patty, cheddar, pickles, special sauce", price: 249, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80", category: "Burgers", isVeg: false, isBestseller: true },
      { id: 102, name: "BBQ Bacon Burger", desc: "Crispy bacon, BBQ sauce, caramelized onion, Swiss cheese", price: 299, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&q=80", category: "Burgers", isVeg: false, isBestseller: false },
      { id: 103, name: "Veggie Delight Burger", desc: "Aloo tikki, lettuce, tomato, mint chutney", price: 179, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=300&q=80", category: "Burgers", isVeg: true, isBestseller: false },
      { id: 104, name: "Crispy Chicken Burger", desc: "Fried chicken fillet, coleslaw, sriracha mayo", price: 229, image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=300&q=80", category: "Burgers", isVeg: false, isBestseller: true },
      { id: 105, name: "Loaded Fries", desc: "Crispy fries with cheese sauce, jalapeños, chives", price: 149, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=300&q=80", category: "Sides", isVeg: true, isBestseller: false },
      { id: 106, name: "Onion Rings", desc: "Golden battered rings with dipping sauce", price: 119, image: "https://images.unsplash.com/photo-1529987779-a5e7fe65b5e0?w=300&q=80", category: "Sides", isVeg: true, isBestseller: false },
      { id: 107, name: "Oreo Shake", desc: "Thick milkshake with crushed Oreo cookies", price: 169, image: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=300&q=80", category: "Drinks", isVeg: true, isBestseller: false },
    ]
  },
  {
    id: 2,
    name: "Pizza Palace",
    cuisine: "Italian, Pizza",
    category: "pizza",
    rating: 4.7,
    reviews: 2890,
    deliveryTime: "25-35 min",
    deliveryFee: 0,
    minOrder: 299,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1200&q=80",
    tags: ["Free Delivery", "Top Rated"],
    address: "45, Linking Road, Bandra West, Mumbai",
    discount: "Buy 1 Get 1 Free",
    isOpen: true,
    menu: [
      { id: 201, name: "Margherita", desc: "Classic tomato base, fresh mozzarella, basil", price: 299, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&q=80", category: "Pizzas", isVeg: true, isBestseller: true },
      { id: 202, name: "Pepperoni Feast", desc: "Double pepperoni, mozzarella, tomato sauce", price: 399, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&q=80", category: "Pizzas", isVeg: false, isBestseller: true },
      { id: 203, name: "BBQ Chicken Supreme", desc: "Grilled chicken, BBQ sauce, red onion, peppers", price: 449, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80", category: "Pizzas", isVeg: false, isBestseller: false },
      { id: 204, name: "Four Cheese", desc: "Mozzarella, cheddar, parmesan, gorgonzola", price: 419, image: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=300&q=80", category: "Pizzas", isVeg: true, isBestseller: false },
      { id: 205, name: "Garlic Bread", desc: "Toasted garlic butter bread with herbs", price: 129, image: "https://images.unsplash.com/photo-1619531040576-f9416740661e?w=300&q=80", category: "Starters", isVeg: true, isBestseller: false },
      { id: 206, name: "Tiramisu", desc: "Classic Italian dessert, mascarpone, espresso", price: 189, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&q=80", category: "Desserts", isVeg: true, isBestseller: false },
    ]
  },
  {
    id: 3,
    name: "Spice Garden",
    cuisine: "Indian, Biryani",
    category: "indian",
    rating: 4.3,
    reviews: 3420,
    deliveryTime: "30-45 min",
    deliveryFee: 19,
    minOrder: 249,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1563379091339-03246963d51c?w=1200&q=80",
    tags: ["Bestseller", "Spicy"],
    address: "78, Park Street, Kolkata",
    discount: "₹50 OFF on ₹399+",
    isOpen: true,
    menu: [
      { id: 301, name: "Chicken Biryani", desc: "Dum-style biryani with tender chicken, saffron rice, raita", price: 299, image: "https://images.unsplash.com/photo-1563379091339-03246963d51c?w=300&q=80", category: "Biryani", isVeg: false, isBestseller: true },
      { id: 302, name: "Veg Biryani", desc: "Fragrant basmati with seasonal vegetables, saffron", price: 229, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&q=80", category: "Biryani", isVeg: true, isBestseller: false },
      { id: 303, name: "Butter Chicken", desc: "Creamy tomato gravy, tender chicken, served with naan", price: 319, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80", category: "Curries", isVeg: false, isBestseller: true },
      { id: 304, name: "Dal Makhani", desc: "Slow-cooked black lentils, cream, butter, spices", price: 199, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&q=80", category: "Curries", isVeg: true, isBestseller: false },
      { id: 305, name: "Tandoori Roti (4 pcs)", desc: "Fresh baked whole wheat roti from tandoor", price: 79, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=300&q=80", category: "Breads", isVeg: true, isBestseller: false },
      { id: 306, name: "Gulab Jamun", desc: "Soft milk dumplings in rose-flavored sugar syrup", price: 89, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&q=80", category: "Desserts", isVeg: true, isBestseller: false },
    ]
  },
  {
    id: 4,
    name: "Dragon Wok",
    cuisine: "Chinese, Asian",
    category: "chinese",
    rating: 4.4,
    reviews: 1870,
    deliveryTime: "25-40 min",
    deliveryFee: 39,
    minOrder: 299,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=1200&q=80",
    tags: ["New", "Trending"],
    address: "23, Sector 18, Noida",
    discount: "15% OFF on ₹499+",
    isOpen: true,
    menu: [
      { id: 401, name: "Chicken Fried Rice", desc: "Wok-tossed rice with egg, veggies, soy sauce", price: 219, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&q=80", category: "Rice", isVeg: false, isBestseller: true },
      { id: 402, name: "Hakka Noodles", desc: "Stir-fried noodles with vegetables and soy sauce", price: 199, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80", category: "Noodles", isVeg: true, isBestseller: false },
      { id: 403, name: "Manchurian Gravy", desc: "Fried veggie balls in spicy manchurian sauce", price: 229, image: "https://images.unsplash.com/photo-1626711934535-9749ea30db47?w=300&q=80", category: "Starters", isVeg: true, isBestseller: true },
      { id: 404, name: "Kung Pao Chicken", desc: "Spicy chicken with peanuts, dried chilies, veggies", price: 289, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300&q=80", category: "Main Course", isVeg: false, isBestseller: false },
      { id: 405, name: "Spring Rolls (6 pcs)", desc: "Crispy rolls filled with vegetables and glass noodles", price: 149, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=300&q=80", category: "Starters", isVeg: true, isBestseller: false },
    ]
  },
  {
    id: 5,
    name: "Sushi Sakura",
    cuisine: "Japanese, Sushi",
    category: "japanese",
    rating: 4.8,
    reviews: 980,
    deliveryTime: "35-50 min",
    deliveryFee: 59,
    minOrder: 499,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1617196034082-4e4eda3a45f8?w=1200&q=80",
    tags: ["Premium", "Top Rated"],
    address: "7, Lavelle Road, Bengaluru",
    discount: "₹100 OFF on ₹799+",
    isOpen: true,
    menu: [
      { id: 501, name: "Salmon Nigiri (4 pcs)", desc: "Fresh Atlantic salmon over hand-pressed sushi rice", price: 399, image: "https://images.unsplash.com/photo-1617196034082-4e4eda3a45f8?w=300&q=80", category: "Nigiri", isVeg: false, isBestseller: true },
      { id: 502, name: "Dragon Roll", desc: "Shrimp tempura, avocado, cucumber, spicy mayo", price: 499, image: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=300&q=80", category: "Rolls", isVeg: false, isBestseller: true },
      { id: 503, name: "Veggie Maki (8 pcs)", desc: "Cucumber, avocado, carrot in toasted nori", price: 299, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=300&q=80", category: "Rolls", isVeg: true, isBestseller: false },
      { id: 504, name: "Miso Soup", desc: "Traditional Japanese soup with tofu and seaweed", price: 149, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&q=80", category: "Soups", isVeg: true, isBestseller: false },
      { id: 505, name: "Edamame", desc: "Steamed salted soybeans, a Japanese classic", price: 199, image: "https://images.unsplash.com/photo-1564834724105-918b73d2af9e?w=300&q=80", category: "Starters", isVeg: true, isBestseller: false },
    ]
  },
  {
    id: 6,
    name: "Taco Fiesta",
    cuisine: "Mexican, Street Food",
    category: "mexican",
    rating: 4.2,
    reviews: 756,
    deliveryTime: "20-30 min",
    deliveryFee: 29,
    minOrder: 199,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=1200&q=80",
    tags: ["New", "Trending"],
    address: "34, Jubilee Hills, Hyderabad",
    discount: "Free Nachos on ₹499+",
    isOpen: false,
    menu: [
      { id: 601, name: "Chicken Tacos (3 pcs)", desc: "Grilled chicken, pico de gallo, guacamole, sour cream", price: 269, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300&q=80", category: "Tacos", isVeg: false, isBestseller: true },
      { id: 602, name: "Bean & Cheese Burrito", desc: "Flour tortilla, black beans, cheddar, salsa", price: 229, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&q=80", category: "Burritos", isVeg: true, isBestseller: false },
      { id: 603, name: "Nachos Supreme", desc: "Tortilla chips, cheese sauce, jalapeños, guacamole", price: 199, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=300&q=80", category: "Sides", isVeg: true, isBestseller: true },
      { id: 604, name: "Quesadilla", desc: "Grilled flour tortilla with melted cheese and peppers", price: 219, image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&q=80", category: "Mains", isVeg: true, isBestseller: false },
    ]
  },
];

// Cart State
let cart = JSON.parse(localStorage.getItem('tomatoCart')) || [];

function saveCart() {
  localStorage.setItem('tomatoCart', JSON.stringify(cart));
}

function addToCart(restaurantId, itemId) {
  const restaurant = restaurants.find(r => r.id === restaurantId);
  const item = restaurant.menu.find(m => m.id === itemId);
  const existing = cart.find(c => c.itemId === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ restaurantId, restaurantName: restaurant.name, itemId, name: item.name, price: item.price, image: item.image, qty: 1 });
  }
  saveCart();
  updateCartBadge();
}

function removeFromCart(itemId) {
  const existing = cart.find(c => c.itemId === itemId);
  if (existing) {
    existing.qty -= 1;
    if (existing.qty <= 0) cart = cart.filter(c => c.itemId !== itemId);
  }
  saveCart();
  updateCartBadge();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', () => updateCartBadge());
