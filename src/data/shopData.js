/**
 * The Cakes - Single Source of Truth for Cake Shop Data & Configuration
 */

export const SHOP_INFO = {
  name: "THE CAKES",
  tagline: "Specially curated & delicately crafted bakery specials",
  established: "2018",
  phoneDisplay: "+91 98200 12345",
  phoneDial: "+919820012345",
  whatsappNumber: "919820012345",
  email: "orders@thecakes.com",
  address: "Shop No. 4, Bandra West, Linking Road, Mumbai, Maharashtra 400050",
  outlets: "Available across Mumbai, Pune, Delhi NCR & Bengaluru",
  hours: {
    weekdays: "9:00 AM – 11:30 PM",
    weekends: "9:00 AM – 12:00 Midnight",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
  deliveryPartners: {
    zomato: {
      name: "Zomato",
      url: "https://www.zomato.com",
      accent: "#E23744",
      tagline: "Order on Zomato • 4.8 ★ Rating"
    },
    swiggy: {
      name: "Swiggy",
      url: "https://www.swiggy.com",
      accent: "#FC8019",
      tagline: "Order on Swiggy • 30 mins delivery"
    }
  }
};

export const STRAWBERRY_SPECIALS = [
  {
    id: "strawberry-maharaja-cake",
    name: "Strawberry Maharaja Cake",
    weight: "500G",
    price: "Rs. 580.00",
    numericPrice: 580,
    category: "strawberry",
    rating: 4.9,
    reviews: 138,
    shortDescription: "Freshly harvested strawberries encased in vanilla mousse and white chocolate net lattice.",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "strawberry-macarons",
    name: "Strawberry Macarons",
    weight: "1 PC",
    price: "Rs. 50.00",
    numericPrice: 50,
    category: "strawberry",
    rating: 4.8,
    reviews: 210,
    shortDescription: "Crisp Parisian almond shells sandwiched with fresh Mahabaleshwar strawberry ganache.",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "strawberry-forest",
    name: "Strawberry Forest",
    weight: "500G / 1000G",
    price: "From Rs. 285.00",
    numericPrice: 285,
    category: "strawberry",
    rating: 4.9,
    reviews: 164,
    shortDescription: "Decadent red glaze forest cake decorated with dark chocolate shards and white chocolate swirl.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "strawberry-delight",
    name: "Strawberry Delight",
    weight: "1 PC / 500G / 1000G",
    price: "From Rs. 60.00",
    numericPrice: 60,
    category: "strawberry",
    rating: 4.9,
    reviews: 195,
    shortDescription: "Layers of delicate pink sponge, strawberry coulis, and light whipped fresh cream pastry.",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=700&q=80"
  }
];

export const CAKES = [
  ...STRAWBERRY_SPECIALS,
  {
    id: "3d-barbie-princess-cake",
    name: "3D Barbie Doll Princess Cake",
    weight: "1.5 KG / 2 KG",
    price: "Rs. 1,450.00",
    numericPrice: 1450,
    category: "3d-cakes",
    rating: 5.0,
    reviews: 82,
    shortDescription: "Sculpted edible doll gown cake with handcrafted lilac ruffles, white bow, and vanilla cream layers.",
    image: "/images/barbie-3d-cake.jpg"
  },
  {
    id: "3d-unicorn-fantasy-cake",
    name: "3D Unicorn Fantasy Cake",
    weight: "1 KG / 1.5 KG",
    price: "Rs. 1,350.00",
    numericPrice: 1350,
    category: "3d-cakes",
    rating: 5.0,
    reviews: 112,
    shortDescription: "Pastel buttercream mane swirls, handcrafted golden spiral horn, and soft Belgian vanilla sponge.",
    image: "/images/unicorn-3d-cake.jpg"
  },
  {
    id: "3d-cosmic-galaxy-cake",
    name: "3D Cosmic Galaxy Mirror Cake",
    weight: "1 KG / 2 KG",
    price: "Rs. 1,280.00",
    numericPrice: 1280,
    category: "3d-cakes",
    rating: 4.9,
    reviews: 67,
    shortDescription: "Mesmerizing marbled galaxy glaze with edible stardust luster and blueberry lavender mousse.",
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "belgian-ferrero-hazelnut",
    name: "Belgian Ferrero Hazelnut Cake",
    weight: "500G / 1000G",
    price: "Rs. 890.00",
    numericPrice: 890,
    category: "chocolate",
    rating: 5.0,
    reviews: 245,
    shortDescription: "Roasted Piedmont hazelnut praline, glossy dark ganache drip, and whole Ferrero Rocher truffles.",
    image: "/images/ferrero-chocolate-cake.jpg"
  },
  {
    id: "studio-signature-truffle",
    name: "Signature Dutch Chocolate Truffle",
    weight: "500G / 1000G",
    price: "Rs. 550.00",
    numericPrice: 550,
    category: "chocolate",
    rating: 5.0,
    reviews: 320,
    shortDescription: "Our legendary dark chocolate truffle sponge coated in dense silky dark Belgian ganache.",
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "triple-chocolate-fudge",
    name: "Triple Chocolate Mousse Cake",
    weight: "500G / 1000G",
    price: "Rs. 640.00",
    numericPrice: 640,
    category: "chocolate",
    rating: 4.9,
    reviews: 178,
    shortDescription: "Three decadent layers of dark, milk, and white Belgian chocolate mousse on moist cocoa sponge.",
    image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "lotus-biscoff-caramel",
    name: "Lotus Biscoff Caramel Crunch",
    weight: "500G / 1000G",
    price: "Rs. 760.00",
    numericPrice: 760,
    category: "birthday",
    rating: 4.9,
    reviews: 189,
    shortDescription: "Spiced speculoos sponge layered with creamy Biscoff spread, caramel drips, and biscuit crunch.",
    image: "/images/biscoff-cake.jpg"
  },
  {
    id: "red-velvet-cream-cheese",
    name: "Royal Red Velvet Cake",
    weight: "500G / 1000G",
    price: "Rs. 620.00",
    numericPrice: 620,
    category: "birthday",
    rating: 4.8,
    reviews: 140,
    shortDescription: "Crimson cocoa sponge layered with silky Philadelphia cream cheese frosting.",
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "rainbow-confetti-celebration",
    name: "Rainbow Confetti Birthday Cake",
    weight: "500G / 1000G",
    price: "Rs. 680.00",
    numericPrice: 680,
    category: "birthday",
    rating: 4.9,
    reviews: 132,
    shortDescription: "Fluffy Madagascar vanilla bean sponge bursting with rainbow sprinkles and whipped buttercream.",
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "classic-berry-cheesecake",
    name: "New York Berry Baked Cheesecake",
    weight: "500G / 1000G",
    price: "Rs. 790.00",
    numericPrice: 790,
    category: "cheesecakes",
    rating: 4.9,
    reviews: 156,
    shortDescription: "Velvety slow-baked cream cheesecake on a golden biscuit crust topped with wild berry compote.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "fresh-fruit-gateau",
    name: "Exotic Fresh Fruit Gateau",
    weight: "500G / 1000G",
    price: "Rs. 650.00",
    numericPrice: 650,
    category: "birthday",
    rating: 4.8,
    reviews: 124,
    shortDescription: "Light vanilla sponge layered with kiwi, mango, berries, and delicate Chantilly fresh cream.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "walnut-fudge-brownie-box",
    name: "Overload Walnut Fudge Brownie (Box of 4)",
    weight: "4 PCS",
    price: "Rs. 320.00",
    numericPrice: 320,
    category: "brownies",
    rating: 4.9,
    reviews: 410,
    shortDescription: "Gooey, crackly top fudgy brownies packed with toasted California walnuts.",
    image: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "gourmet-cupcake-box",
    name: "Assorted Gourmet Cupcakes (Box of 6)",
    weight: "6 PCS",
    price: "Rs. 480.00",
    numericPrice: 480,
    category: "cupcakes",
    rating: 4.9,
    reviews: 215,
    shortDescription: "Hand-piped assortment of Red Velvet, Belgian Chocolate, Strawberry Swirl, and Vanilla Bean.",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "pastel-floral-wedding-tier",
    name: "Pastel Floral 2-Tier Celebration Cake",
    weight: "2 KG / 3 KG",
    price: "Rs. 2,450.00",
    numericPrice: 2450,
    category: "3d-cakes",
    rating: 5.0,
    reviews: 74,
    shortDescription: "Two-tier architectural celebration cake adorned with pastel buttercream blossoms and gold pearls.",
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=700&q=80"
  }
];

export const CATEGORIES = [
  { id: "all", name: "All Specials" },
  { id: "strawberry", name: "🍓 Strawberry Specials" },
  { id: "3d-cakes", name: "✨ 3D Sculpted Cakes" },
  { id: "chocolate", name: "🍫 Chocolate Truffle" },
  { id: "birthday", name: "🎂 Birthday Cakes" },
  { id: "cheesecakes", name: "🧀 Cheesecakes" },
  { id: "cupcakes", name: "🧁 Cupcakes" },
  { id: "brownies", name: "🥧 Signature Brownies" }
];
