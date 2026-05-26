export interface MenuItem {
  name: string;
  price: string;
  description?: string;
}

export interface MenuCategory {
  category: string;
  emoji: string;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    category: "Tea",
    emoji: "🍵",
    items: [
      { name: "Special Doodh Patti", price: "Rs. 80", description: "Creamy milk tea brewed to perfection" },
      { name: "Kashmiri Pink Tea", price: "Rs. 150", description: "Traditional pink chai with cardamom" },
      { name: "Green Tea", price: "Rs. 60", description: "Light and refreshing" },
      { name: "Masala Chai", price: "Rs. 80", description: "Spiced tea with ginger & cardamom" },
    ],
  },
  {
    category: "Coffee",
    emoji: "☕",
    items: [
      { name: "Espresso", price: "Rs. 200", description: "Rich single shot espresso" },
      { name: "Latte", price: "Rs. 250", description: "Smooth espresso with steamed milk" },
      { name: "Cold Brew", price: "Rs. 300", description: "Slow-steeped iced coffee" },
      { name: "Cappuccino", price: "Rs. 280", description: "Espresso with frothy milk foam" },
    ],
  },
  {
    category: "Fast Food",
    emoji: "🍔",
    items: [
      { name: "Chicken Burger", price: "Rs. 350", description: "Crispy chicken patty with fresh veggies" },
      { name: "Club Sandwich", price: "Rs. 280", description: "Grilled triple-layer sandwich" },
      { name: "French Fries", price: "Rs. 150", description: "Crispy golden fries with dip" },
      { name: "Chicken Wrap", price: "Rs. 320", description: "Tortilla wrap with spicy chicken" },
      { name: "Zinger Burger", price: "Rs. 380", description: "Crunchy zinger with special sauce" },
    ],
  },
  {
    category: "Beverages",
    emoji: "🥤",
    items: [
      { name: "Fresh Lemonade", price: "Rs. 120", description: "Freshly squeezed lemon drink" },
      { name: "Mango Shake", price: "Rs. 200", description: "Thick mango milkshake" },
      { name: "Mineral Water", price: "Rs. 50", description: "500ml bottled water" },
      { name: "Soft Drinks", price: "Rs. 70", description: "Coke, Sprite, or Fanta" },
    ],
  },
];

export const testimonials = [
  {
    name: "Ahmed Khan",
    rating: 5,
    text: "Best doodh patti in Jaranwala! The ambiance is amazing and the staff is very friendly.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
  },
  {
    name: "Fatima Ali",
    rating: 5,
    text: "Love their Kashmiri chai and the chicken burger is to die for. Highly recommended!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
  },
  {
    name: "Usman Raza",
    rating: 4,
    text: "Great place to hang out with friends. The cold brew coffee is amazing and the prices are reasonable.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
  },
  {
    name: "Sara Ahmed",
    rating: 5,
    text: "The club sandwich and french fries are my go-to order. Perfect spot for a casual evening.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
  },
];

export const cafeInfo = {
  name: "Mianwale Cafe",
  tagline: "Fresh Tea, Coffee & Fast Food",
  address: "West Canal Rd, Near Haider Garden, Jaranwala, Punjab, Pakistan",
  phone: "+92 300 7620568",
  email: "info@mianwalecafe.pk",
  hours: "7:00 AM – 11:00 PM",
  mapsUrl: "https://maps.google.com/maps?q=Jaranwala&output=embed",
};

export const galleryPhotos = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    alt: "Cafe interior with warm lighting",
    width: 800,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80",
    alt: "Beautiful coffee art",
    width: 500,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&q=80",
    alt: "Delicious cafe food",
    width: 500,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80",
    alt: "Cozy cafe ambience",
    width: 800,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&q=80",
    alt: "Latte art pouring",
    width: 500,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=500&q=80",
    alt: "Fresh pastries",
    width: 500,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    alt: "Coffee shop exterior",
    width: 800,
    height: 500,
  },
  {
    src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80",
    alt: "Espresso machine",
    width: 500,
    height: 500,
  },
];
