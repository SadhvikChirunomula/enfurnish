// state variables
let products = [];
let cart = [];
let orders = [];
let inquiries = [];
let reviewsList = [];

const DEFAULT_PRODUCTS = [
  {
    "title": "Solid Sheesham Wood Rectangle Centre Table, Coffee Table for Living Room, Wooden Sofa Center Table with Shelf Storage for Home & Office | Rosewood, Walnut, Pre Assembled & Ready to Use",
    "name": "Solid Sheesham Wood Rectangle Centre Table, Coffee Table for Living Room, Wooden Sofa Center Table with Shelf Storage for Home & Office",
    "price_str": "₹6,195",
    "price": 6195,
    "original_price_str": "₹16,183",
    "original_price": 16183,
    "discount": 61,
    "image": "assets/images/product_1.jpg",
    "rating_str": "4.3 out of 5 stars",
    "rating": 4.3,
    "reviews_count": "112",
    "reviews": 112,
    "category": "Tables",
    "description": "Elegant Solid Sheesham Wood coffee table designed for modern living rooms. Handcrafted from premium grade Sheesham wood with a rich walnut finish, it offers both robustness and style. Features a smooth, spacious rectangular top with curved edges for safety and beautiful wood grain patterns.",
    "dimensions": "36 x 24 x 18 inches",
    "wood_type": "Solid Sheesham Wood (Rosewood)",
    "assembly": "Minimal Assembly Required"
  },
  {
    "title": "Sheesham Wood Rectangle Center Coffee Table for Living Room | Centre Table for Drawing Room Office & Home | Multicolor Tile Design Wooden Coffee Table | Honey Finish",
    "name": "Sheesham Wood Rectangle Center Coffee Table for Living Room",
    "price_str": "₹7,999",
    "price": 7999,
    "original_price_str": "₹14,999",
    "original_price": 14999,
    "discount": 46,
    "image": "assets/images/product_2.jpg",
    "rating_str": "4.3 out of 5 stars",
    "rating": 4.3,
    "reviews_count": "112",
    "reviews": 112,
    "category": "Tables",
    "description": "Elegant Solid Sheesham Wood coffee table designed for modern living rooms. Handcrafted from premium grade Sheesham wood with a rich walnut finish, it offers both robustness and style. Features a smooth, spacious rectangular top with curved edges for safety and beautiful wood grain patterns.",
    "dimensions": "36 x 24 x 18 inches",
    "wood_type": "Solid Sheesham Wood (Rosewood)",
    "assembly": "Minimal Assembly Required"
  },
  {
    "title": "Solid Sheesham Wood Coffee Table with 4 Stool | Square Centre Table with Stool | Center Table with 4 Stools for Living Room|Patio Table with 4 Puffy for Home| wallnut Finish, Pre Assembled",
    "name": "Solid Sheesham Wood Coffee Table with 4 Stool",
    "price_str": "₹13,799",
    "price": 13799,
    "original_price_str": "₹31,388",
    "original_price": 31388,
    "discount": 56,
    "image": "assets/images/product_3.jpg",
    "rating_str": "4.3 out of 5 stars",
    "rating": 4.3,
    "reviews_count": "112",
    "reviews": 112,
    "category": "Tables",
    "description": "Elegant Solid Sheesham Wood coffee table designed for modern living rooms. Handcrafted from premium grade Sheesham wood with a rich walnut finish, it offers both robustness and style. Features a smooth, spacious rectangular top with curved edges for safety and beautiful wood grain patterns.",
    "dimensions": "36 x 24 x 18 inches",
    "wood_type": "Solid Sheesham Wood (Rosewood)",
    "assembly": "Minimal Assembly Required"
  },
  {
    "title": "Wooden Plush Upholstered Dining Chair Set of 2 | Accent Chair for Living/Drawing Room, Bedroom & Office | Upholstery Barrel Arm Chair with Velvet Fabric | Sheesham Wood Legs, Blue",
    "name": "Wooden Plush Upholstered Dining Chair Set of 2",
    "price_str": "₹11,899",
    "price": 11899,
    "original_price_str": "₹48,999",
    "original_price": 48999,
    "discount": 75,
    "image": "assets/images/product_4.jpg",
    "rating_str": "4.0 out of 5 stars",
    "rating": 4.0,
    "reviews_count": "21",
    "reviews": 21,
    "category": "Seating",
    "description": "Set of 2 plush upholstered dining chairs. Featuring solid Sheesham wood legs and premium quality cushion upholstery. Ergonomically shaped high backrest provides exceptional comfort for long dining sessions, while the elegant silhouette enhances any dining room decor.",
    "dimensions": "18 x 18 x 38 inches",
    "wood_type": "Solid Sheesham Wood & Premium Fabric",
    "assembly": "Pre-Assembled"
  },
  {
    "title": "Wooden Study Table for Adults, Writing Desk, Sheesham Wood, Walnut Finish",
    "name": "Wooden Study Table for Adults, Writing Desk, Sheesham Wood, Walnut Finish",
    "price_str": "₹9,399",
    "price": 9399,
    "original_price_str": "₹18,999",
    "original_price": 18999,
    "discount": 50,
    "image": "assets/images/product_5.jpg",
    "rating_str": "5.0 out of 5 stars",
    "rating": 5.0,
    "reviews_count": "2",
    "reviews": 2,
    "category": "Tables",
    "description": "Sturdy Wooden Study Table for adults and children. Designed as a functional writing desk with storage drawers, this Sheesham wood desk is perfect for home office work and study setups. Boasts a natural matte finish that showcases the natural wood striations.",
    "dimensions": "42 x 20 x 30 inches",
    "wood_type": "Solid Sheesham Wood (Rosewood)",
    "assembly": "DIY (Do It Yourself) - Easy Assembly"
  },
  {
    "title": "Solid Sheesham Wood 2 Seater [Bench].for Living Room | Wooden Dining |with Cushion for Home | Armrest Bed Bench | Two Seater Sofa Couch for Hall | Benches for Bedroom| Honey Finish",
    "name": "Solid Sheesham Wood 2 Seater [Bench].for Living Room",
    "price_str": "₹7,609",
    "price": 7609,
    "original_price_str": "₹17,164",
    "original_price": 17164,
    "discount": 55,
    "image": "assets/images/product_6.jpg",
    "rating_str": "3.9 out of 5 stars",
    "rating": 3.9,
    "reviews_count": "7",
    "reviews": 7,
    "category": "Benches",
    "description": "Versatile 2-3 seater wooden bench, perfect for dining tables, living rooms, corridors, or at the foot of your bed. Built with high-grade solid Sheesham wood. The seating surface features natural wood grain with options for plush cushioning or a smooth wooden bench finish.",
    "dimensions": "45 x 15 x 18 inches",
    "wood_type": "Solid Sheesham Wood",
    "assembly": "Pre-Assembled"
  },
  {
    "title": "Wooden 3 Seater Bench for Living and Dining Room Bed Bench for Drawing Room Home Balcony Sitting Sofa Couch for Hall Solid Sheesham Wood Furniture Honey Finish",
    "name": "Wooden 3 Seater Bench for Living and Dining Room Bed Bench for Drawing Room Home Balcony Sitting Sofa Couch for Hall Solid Sheesham Wood Furniture Honey Finish",
    "price_str": "₹6,379",
    "price": 6379,
    "original_price_str": "₹14,712",
    "original_price": 14712,
    "discount": 56,
    "image": "assets/images/product_7.jpg",
    "rating_str": "4.2 out of 5 stars",
    "rating": 4.2,
    "reviews_count": "0",
    "reviews": 0,
    "category": "Benches",
    "description": "Versatile 2-3 seater wooden bench, perfect for dining tables, living rooms, corridors, or at the foot of your bed. Built with high-grade solid Sheesham wood. The seating surface features natural wood grain with options for plush cushioning or a smooth wooden bench finish.",
    "dimensions": "45 x 15 x 18 inches",
    "wood_type": "Solid Sheesham Wood",
    "assembly": "Pre-Assembled"
  },
  {
    "title": "Wooden Plush Upholstered Dining Chair Set of 2 | Accent Chair for Living/Drawing Room, Bedroom & Office | Upholstery Barrel Arm Chair with Velvet Fabric | Sheesham Wood Legs, Peach",
    "name": "Wooden Plush Upholstered Dining Chair Set of 2",
    "price_str": "₹11,899",
    "price": 11899,
    "original_price_str": "₹48,999",
    "original_price": 48999,
    "discount": 75,
    "image": "assets/images/product_8.jpg",
    "rating_str": "4.0 out of 5 stars",
    "rating": 4.0,
    "reviews_count": "21",
    "reviews": 21,
    "category": "Seating",
    "description": "Set of 2 plush upholstered dining chairs. Featuring solid Sheesham wood legs and premium quality cushion upholstery. Ergonomically shaped high backrest provides exceptional comfort for long dining sessions, while the elegant silhouette enhances any dining room decor.",
    "dimensions": "18 x 18 x 38 inches",
    "wood_type": "Solid Sheesham Wood & Premium Fabric",
    "assembly": "Pre-Assembled"
  },
  {
    "title": "Wooden 3 Seater Bench for Living Room Dining Bench with Cushion for Home Three Seater Sofa Couch for Hall Bed for Bedroom Solid Sheesham Wood Furniture Walnut Finish",
    "name": "Wooden 3 Seater Bench for Living Room Dining Bench with Cushion for Home Three Seater Sofa Couch for Hall Bed for Bedroom Solid Sheesham Wood Furniture Walnut Finish",
    "price_str": "₹6,479",
    "price": 6479,
    "original_price_str": "₹14,712",
    "original_price": 14712,
    "discount": 55,
    "image": "assets/images/product_9.jpg",
    "rating_str": "4.2 out of 5 stars",
    "rating": 4.2,
    "reviews_count": "0",
    "reviews": 0,
    "category": "Benches",
    "description": "Versatile 2-3 seater wooden bench, perfect for dining tables, living rooms, corridors, or at the foot of your bed. Built with high-grade solid Sheesham wood. The seating surface features natural wood grain with options for plush cushioning or a smooth wooden bench finish.",
    "dimensions": "45 x 15 x 18 inches",
    "wood_type": "Solid Sheesham Wood",
    "assembly": "Pre-Assembled"
  },
  {
    "title": "Solid Sheesham Wood Sofa Set 3 Seater|Wooden Sofa Set|3-Person Sofa|Sofa Sets for Living Room|Three Seater Sofa Set|Rosewood, Dark Brown Finish, Pre Assembled Sofa & Ready to Use",
    "name": "Solid Sheesham Wood Sofa Set 3 Seater",
    "price_str": "₹16,999",
    "price": 16999,
    "original_price_str": "₹39,236",
    "original_price": 39236,
    "discount": 56,
    "image": "assets/images/product_10.jpg",
    "rating_str": "4.0 out of 5 stars",
    "rating": 4.0,
    "reviews_count": "1",
    "reviews": 1,
    "category": "Seating",
    "description": "Luxurious 3-Seater Solid Sheesham Wood Sofa Set. This premium, three-person couch provides a statement piece for your living room. The frame is entirely built from seasoned Sheesham wood, paired with ultra-soft cushions that retain their shape and provide comfortable lumbar support.",
    "dimensions": "72 x 30 x 32 inches",
    "wood_type": "Solid Sheesham Wood & High-Density Foam",
    "assembly": "Professional Assembly Provided"
  },
  {
    "title": "High Back Wing Chair Made of Solid Sheesham Wood, a One Seater Maharaja Lounge Sofa, Featuring Mayor Arm Rest and Cushion, Pre-Assembled for use in Living Room, Bedroom",
    "name": "High Back Wing Chair Made of Solid Sheesham Wood, a One Seater Maharaja Lounge Sofa, Featuring Mayor Arm Rest and Cushion, Pre",
    "price_str": "₹13,999",
    "price": 13999,
    "original_price_str": "₹33,105",
    "original_price": 33105,
    "discount": 57,
    "image": "assets/images/product_11.jpg",
    "rating_str": "4.2 out of 5 stars",
    "rating": 4.2,
    "reviews_count": "0",
    "reviews": 0,
    "category": "Seating",
    "description": "Royal High Back Wing Chair for ultimate relaxation. Made with a solid Sheesham wood internal structure and upholstered in high-density foam and rich velvet fabric. Features elegant wing sides and hand-tufted detailing that brings a touch of vintage luxury to any reading corner or living space.",
    "dimensions": "32 x 30 x 42 inches",
    "wood_type": "Solid Sheesham Wood & Velvet Upholstery",
    "assembly": "Pre-Assembled"
  }
];


// Seed Default Data for the Merchant Dashboard if not already in localStorage
const DEFAULT_ORDERS = [
  {
    orderId: "EF-8419",
    customerName: "Arjun Mehta",
    email: "arjun.mehta@gmail.com",
    phone: "+91 98101 23456",
    date: "2026-06-14",
    products: "Solid Sheesham Wood Coffee Table with 4 Stools x 1",
    amount: 13799,
    paymentMethod: "cod",
    status: "Delivered"
  },
  {
    orderId: "EF-8422",
    customerName: "Priya Sharma",
    email: "priya.sh@yahoo.com",
    phone: "+91 88202 98765",
    date: "2026-06-15",
    products: "Wooden Plush Dining Chairs Set of 2 x 1, Wooden Study Table x 1",
    amount: 21298,
    paymentMethod: "card",
    status: "Shipped"
  },
  {
    orderId: "EF-8425",
    customerName: "Rohan Verma",
    email: "rohan.v@outlook.com",
    phone: "+91 77303 55443",
    date: "2026-06-16",
    products: "Wooden 3 Seater Bench x 2",
    amount: 12758,
    paymentMethod: "cod",
    status: "Pending"
  }
];

const DEFAULT_INQUIRIES = [
  {
    date: "2026-06-15",
    name: "Vikram Malhotra",
    email: "vikram.m@gmail.com",
    phone: "+91 95605 11223",
    product: "Coffee Table",
    dimensions: "50 x 30 x 20 inches",
    finish: "Dark Walnut (Elegant Brown)",
    details: "Need powder-coated black metal legs instead of Sheesham legs for an industrial look.",
    status: "Contacted"
  },
  {
    date: "2026-06-16",
    name: "Anjali Sen",
    email: "anjali.sen@rediffmail.com",
    phone: "+91 81303 44556",
    product: "Sofa Set",
    dimensions: "84 x 36 x 32 inches",
    finish: "Natural Matte",
    details: "Looking for high-density foam (40 density) and cream-colored textured cotton fabric for the sofa cushions.",
    status: "Pending"
  }
];

const DEFAULT_REVIEWS = [
  {
    name: "Vikram Jeet Singh",
    location: "Chandigarh, PB",
    product: "High Back Wing Chair Made of Solid Sheesham Wood, a One Seater Maharaja Lounge Sofa, Featuring Mayor Arm Rest and Cushion, Pre",
    rating: 5,
    date: "June 15, 2026",
    text: "I ordered the High Back Wing Chair in peach upholstery. The Sheesham wood legs and frame match my study desk perfectly. The tufted velvet is soft and very premium. It has become my absolute favorite reading corner spot!"
  },
  {
    name: "Priya Krishnan",
    location: "Bangalore, KA",
    product: "Sheesham Wood Rectangle Center Coffee Table for Living Room",
    rating: 5,
    date: "June 12, 2026",
    text: "The multicolor tiles on this coffee table look even better in person. The wood is dense, sturdy, and heavy. It has a beautiful honey finish. Delivered pre-assembled and well-packaged to Bangalore."
  },
  {
    name: "Anirban Dasgupta",
    location: "Kolkata, WB",
    product: "Solid Sheesham Wood Rectangle Centre Table, Coffee Table for Living Room, Wooden Sofa Center Table with Shelf Storage for Home & Office",
    rating: 4.5,
    date: "June 08, 2026",
    text: "Outstanding quality Sheesham timber. You can feel the weight and solid build immediately. The walnut finish is flawless. Knocked off 0.5 stars because delivery took a couple of days longer than promised, but the product is definitely worth it!"
  },
  {
    name: "Sneha Kulkarni",
    location: "Pune, MH",
    product: "Wooden Study Table for Adults, Writing Desk, Sheesham Wood, Walnut Finish",
    rating: 5,
    date: "June 05, 2026",
    text: "Stunning writing desk. The drawers slide smoothly, and the natural wood grains are beautifully preserved. Highly functional for my work-from-home setup. Excellent value for money!"
  },
  {
    name: "Arjun Raghavan",
    location: "Chennai, TN",
    product: "Solid Sheesham Wood Coffee Table with 4 Stool",
    rating: 5,
    date: "May 28, 2026",
    text: "Amazing space saver! The four stools nest perfectly under the main coffee table. The cushions are firm and the honey gloss finish highlights the natural rosewood grain. Masterpiece craftsmanship."
  },
  {
    name: "Meera Joshi",
    location: "Mumbai, MH",
    product: "Wooden Plush Upholstered Dining Chair Set of 2",
    rating: 4.5,
    date: "May 20, 2026",
    text: "Highly comfortable dining chairs with beautiful velvet blue fabric. The Sheesham wood legs are solid and strong. It has transformed our dining room aesthetics. Thank you Enfurnish!"
  }
];

// Load application data
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  await loadProducts();
  loadReviews();
  populateReviewsDropdown();
  renderReviews();
  initReviewFormStars();
  
  // Pre-populate review date to today
  const revDateInput = document.getElementById("rev-date");
  if (revDateInput) {
    revDateInput.value = new Date().toISOString().split("T")[0];
  }
  
  loadCart();
  loadDashboardData();
  
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  setupEventListeners();
  renderShopGrid();
  
  // Initialize GSAP Scroll animations
  initGSAPAnimations();
  
  // Initialize Custom Sizing 3D Box Preview
  init3DBox();

  // Initialize Hero Slideshow
  initHeroSlideshow();
});

// Hero Banner Image Slideshow/Carousel
function initHeroSlideshow() {
  const slides = document.querySelectorAll(".hero-slide");
  const indicators = document.querySelectorAll(".hero-slide-indicators .indicator");
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  const slideInterval = 6000; // 6 seconds per slide
  let timer = setInterval(nextSlide, slideInterval);
  
  function goToSlide(n) {
    slides[currentSlide].classList.remove("active");
    indicators[currentSlide].classList.remove("active");
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add("active");
    indicators[currentSlide].classList.add("active");
  }
  
  function nextSlide() {
    goToSlide(currentSlide + 1);
  }
  
  // Handle indicator clicks
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      clearInterval(timer);
      goToSlide(index);
      timer = setInterval(nextSlide, slideInterval);
    });
  });
}

// Theme Management (Dark/Light mode)
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    if (themeIcon) themeIcon.setAttribute("data-lucide", "sun");
  } else {
    body.classList.remove("dark-mode");
    if (themeIcon) themeIcon.setAttribute("data-lucide", "moon");
  }
  
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      const isDark = body.classList.contains("dark-mode");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      
      // Update theme toggle icon
      if (themeIcon) {
        themeIcon.setAttribute("data-lucide", isDark ? "sun" : "moon");
        lucide.createIcons();
      }
      showNotification(isDark ? "Obsidian Dark Mode enabled" : "Warm Cream Light Mode enabled", "success");
    });
  }
}

// Fetch products database
async function loadProducts() {
  const cachedProducts = localStorage.getItem("products");
  if (cachedProducts) {
    products = JSON.parse(cachedProducts);
  } else {
    try {
      const response = await fetch("assets/products.json");
      if (response.ok) {
        products = await response.json();
        localStorage.setItem("products", JSON.stringify(products));
      } else {
        throw new Error("Failed to load products.json");
      }
    } catch (error) {
      console.error("Could not fetch product catalog:", error);
      showNotification("Could not fetch products. Using fallback catalog.", "error");
      products = [...DEFAULT_PRODUCTS];
      localStorage.setItem("products", JSON.stringify(products));
    }
  }
}

// Load reviews from localStorage
function loadReviews() {
  const savedReviews = localStorage.getItem("reviews");
  if (savedReviews) {
    try {
      const parsed = JSON.parse(savedReviews);
      // Auto-migrate if reviews are missing the location field
      if (parsed.length > 0 && !parsed.some(r => r.hasOwnProperty("location"))) {
        reviewsList = [...DEFAULT_REVIEWS];
        localStorage.setItem("reviews", JSON.stringify(reviewsList));
      } else {
        reviewsList = parsed;
      }
    } catch (err) {
      reviewsList = [...DEFAULT_REVIEWS];
      localStorage.setItem("reviews", JSON.stringify(reviewsList));
    }
  } else {
    reviewsList = [...DEFAULT_REVIEWS];
    localStorage.setItem("reviews", JSON.stringify(reviewsList));
  }
}

function renderReviews() {
  const container = document.getElementById("reviews-grid-container");
  if (!container) return;
  
  container.innerHTML = reviewsList.map(rev => {
    const initial = rev.name ? rev.name.charAt(0).toUpperCase() : "U";
    
    // Generate star SVGs based on rating value
    let starsHtml = "";
    const fullStars = Math.floor(rev.rating);
    const hasHalf = rev.rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        starsHtml += `<i data-lucide="star" fill="currentColor"></i>`;
      } else if (i === fullStars + 1 && hasHalf) {
        starsHtml += `
          <span style="position: relative; display: inline-block; color: #f59e0b; width: 1.2em; height: 1.2em;">
            <i data-lucide="star" style="position: absolute; top:0; left:0; width:100%; height:100%;"></i>
            <i data-lucide="star" fill="currentColor" style="position: absolute; top:0; left:0; width:100%; height:100%; clip-path: polygon(0 0, 50% 0, 50% 100%, 0% 100%);"></i>
          </span>`;
      } else {
        starsHtml += `<i data-lucide="star"></i>`;
      }
    }
    
    return `
      <div class="review-card">
        <div class="review-header">
          <div class="reviewer-info">
            <div class="reviewer-avatar">${initial}</div>
            <div>
              <h4>${rev.name}</h4>
              <div class="reviewer-meta">
                <span class="review-location"><i data-lucide="map-pin"></i> ${rev.location || "India"}</span>
                <span class="meta-dot">•</span>
                <span class="review-date">${rev.date}</span>
              </div>
            </div>
          </div>
          <div class="review-rating">
            ${starsHtml}
          </div>
        </div>
        <p class="review-text">"${rev.text}"</p>
        <div class="review-product">
          <i data-lucide="shield-check"></i> Verified Purchase: <span>${rev.product}</span>
        </div>
      </div>
    `;
  }).join("");
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function populateReviewsDropdown() {
  const select = document.getElementById("rev-product");
  if (!select) return;
  
  select.innerHTML = `
    <option value="" disabled selected>Select the item you bought</option>
    ${products.map(p => `<option value="${p.name}">${p.name}</option>`).join("")}
    <option value="Bespoke Dining Bench (Custom)">Bespoke Dining Bench (Custom)</option>
    <option value="Solid Sheesham Wood Coffee Table (Custom Size)">Solid Sheesham Wood Coffee Table (Custom Size)</option>
  `;
}

function initReviewFormStars() {
  const container = document.getElementById("star-rating-input");
  if (!container) return;
  
  container.addEventListener("click", function(e) {
    const star = e.target.closest(".star-input-btn");
    if (!star) return;
    const val = parseInt(star.getAttribute("data-value"));
    document.getElementById("rev-rating").value = val;
    
    const stars = container.querySelectorAll(".star-input-btn");
    stars.forEach(s => {
      const sVal = parseInt(s.getAttribute("data-value"));
      if (sVal <= val) {
        s.classList.add("active");
        s.setAttribute("fill", "currentColor");
      } else {
        s.classList.remove("active");
        s.removeAttribute("fill");
      }
    });
  });

  container.addEventListener("mouseover", function(e) {
    const star = e.target.closest(".star-input-btn");
    if (!star) return;
    const val = parseInt(star.getAttribute("data-value"));
    const stars = container.querySelectorAll(".star-input-btn");
    stars.forEach(s => {
      const sVal = parseInt(s.getAttribute("data-value"));
      if (sVal <= val) {
        s.classList.add("hovered");
      } else {
        s.classList.remove("hovered");
      }
    });
  });

  container.addEventListener("mouseout", function() {
    const stars = container.querySelectorAll(".star-input-btn");
    stars.forEach(s => s.classList.remove("hovered"));
  });
}


// Load cart and orders from localStorage
function loadCart() {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
  updateCartBadge();
}

function loadDashboardData() {
  const savedOrders = localStorage.getItem("orders");
  if (savedOrders) {
    orders = JSON.parse(savedOrders);
  } else {
    orders = [...DEFAULT_ORDERS];
    localStorage.setItem("orders", JSON.stringify(orders));
  }

  const savedInquiries = localStorage.getItem("inquiries");
  if (savedInquiries) {
    inquiries = JSON.parse(savedInquiries);
  } else {
    inquiries = [...DEFAULT_INQUIRIES];
    localStorage.setItem("inquiries", JSON.stringify(inquiries));
  }
}

// Toast notification helper
function showNotification(message, type = "success") {
  const container = document.getElementById("notification-container");
  if (!container) return;
  
  const notif = document.createElement("div");
  notif.className = `notification notification-${type}`;
  
  let iconName = "check-circle";
  if (type === "error") iconName = "alert-triangle";
  if (type === "warning") iconName = "info";
  
  notif.innerHTML = `
    <i data-lucide="${iconName}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(notif);
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  // Trigger animation slide in
  setTimeout(() => notif.classList.add("active"), 10);
  
  // Remove after 3.5 seconds
  setTimeout(() => {
    notif.classList.remove("active");
    setTimeout(() => notif.remove(), 400);
  }, 3500);
}

// Set up UI Event Listeners
function setupEventListeners() {
  // Navigation Links / Page Switching
  document.getElementById("nav-logo").addEventListener("click", (e) => {
    e.preventDefault();
    switchPage("page-shop");
  });
  
  document.getElementById("link-shop").addEventListener("click", (e) => {
    e.preventDefault();
    switchPage("page-shop");
  });
  
  document.getElementById("link-custom").addEventListener("click", (e) => {
    e.preventDefault();
    switchPage("page-custom");
  });
  
  document.getElementById("link-admin").addEventListener("click", (e) => {
    e.preventDefault();
    switchPage("page-admin");
    renderAdminDashboard();
  });
  
  document.getElementById("hero-custom-btn").addEventListener("click", (e) => {
    e.preventDefault();
    switchPage("page-custom");
  });

  document.querySelector(".footer-link-custom-trigger").addEventListener("click", (e) => {
    e.preventDefault();
    switchPage("page-custom");
  });

  // Footer category links
  document.querySelectorAll("[data-category-link]").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchPage("page-shop");
      const cat = link.getAttribute("data-category-link");
      
      // Set active category tab
      document.querySelectorAll(".category-tab").forEach(tab => {
        if (tab.getAttribute("data-category") === cat) {
          tab.classList.add("active");
        } else {
          tab.classList.remove("active");
        }
      });
      
      // Filter shop grid
      renderShopGrid(cat);
      document.getElementById("shop-grid-section").scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Category Filter Tabs
  document.querySelectorAll(".category-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".category-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderShopGrid(tab.getAttribute("data-category"));
    });
  });

  // Search & Sort Catalog
  document.getElementById("catalog-search").addEventListener("input", () => {
    const activeCatTab = document.querySelector(".category-tab.active");
    const cat = activeCatTab ? activeCatTab.getAttribute("data-category") : "All";
    renderShopGrid(cat);
  });

  document.getElementById("catalog-sort").addEventListener("change", () => {
    const activeCatTab = document.querySelector(".category-tab.active");
    const cat = activeCatTab ? activeCatTab.getAttribute("data-category") : "All";
    renderShopGrid(cat);
  });

  // Cart Drawer opening/closing
  const cartToggle = document.getElementById("cart-toggle");
  const cartClose = document.getElementById("cart-close");
  const cartBackdrop = document.getElementById("cart-backdrop");
  
  cartToggle.addEventListener("click", () => toggleCartDrawer(true));
  cartClose.addEventListener("click", () => toggleCartDrawer(false));
  cartBackdrop.addEventListener("click", () => toggleCartDrawer(false));

  // Detail Modal closing
  document.getElementById("modal-close").addEventListener("click", () => toggleDetailModal(false));
  document.getElementById("product-modal-backdrop").addEventListener("click", () => toggleDetailModal(false));

  // Cart Drawer Checkout Button
  document.getElementById("cart-checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
      showNotification("Your shopping cart is empty!", "warning");
      return;
    }
    toggleCartDrawer(false);
    switchPage("page-checkout");
    renderCheckoutPage();
  });

  // Custom Sizing Form Submission
  document.getElementById("custom-request-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("custom-name").value;
    const email = document.getElementById("custom-email").value;
    const phone = document.getElementById("custom-phone").value;
    const product = document.getElementById("custom-product").value;
    const length = document.getElementById("custom-length").value;
    const width = document.getElementById("custom-width").value;
    const height = document.getElementById("custom-height").value;
    const finish = document.getElementById("custom-finish").value;
    const details = document.getElementById("custom-details").value;
    
    const newInquiry = {
      date: new Date().toISOString().split("T")[0],
      name,
      email,
      phone,
      product,
      dimensions: `${length} x ${width} x ${height} inches`,
      finish,
      details,
      status: "Pending"
    };
    
    inquiries.push(newInquiry);
    localStorage.setItem("inquiries", JSON.stringify(inquiries));
    
    showNotification("Custom specification received! Our designers will call you.", "success");
    document.getElementById("custom-request-form").reset();
    resetSliders();
    switchPage("page-shop");
  });

  // Checkout Form Submission
  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    const firstName = document.getElementById("checkout-first-name").value;
    const lastName = document.getElementById("checkout-last-name").value;
    const email = document.getElementById("checkout-email").value;
    const phone = document.getElementById("checkout-phone").value;
    const address = document.getElementById("checkout-address").value;
    const city = document.getElementById("checkout-city").value;
    const state = document.getElementById("checkout-state").value;
    const pincode = document.getElementById("checkout-pincode").value;
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    let subtotal = 0;
    cart.forEach(item => {
      subtotal += item.price * item.quantity;
    });
    
    let total = subtotal;
    if (paymentMethod === "card") {
      total = Math.round(subtotal * 0.98); 
    }
    
    const orderId = `EF-${Math.floor(1000 + Math.random() * 9000)}`;
    const productSummary = cart.map(item => `${item.name} x ${item.quantity}`).join(", ");
    
    const newOrder = {
      orderId,
      customerName: `${firstName} ${lastName}`,
      email,
      phone,
      date: new Date().toISOString().split("T")[0],
      products: productSummary,
      amount: total,
      paymentMethod,
      status: "Pending",
      address: `${address}, ${city}, ${state} - ${pincode}`
    };
    
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));
    
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();
    
    switchPage("page-success");
    document.getElementById("success-order-id").textContent = `#${orderId}`;
    document.getElementById("success-total-paid").textContent = `₹${total.toLocaleString("en-IN")}`;
    document.getElementById("checkout-form").reset();
  });

  // Checkout payment radio toggle
  document.querySelectorAll('input[name="payment-method"]').forEach(radio => {
    radio.addEventListener("change", () => {
      updateCheckoutTotals();
    });
  });

  // Success home btn
  document.getElementById("success-home-btn").addEventListener("click", () => {
    switchPage("page-shop");
  });

  // Admin resets demo data
  document.getElementById("admin-reset-btn").addEventListener("click", () => {
    localStorage.removeItem("products");
    localStorage.removeItem("orders");
    localStorage.removeItem("inquiries");
    localStorage.removeItem("cart");
    localStorage.removeItem("reviews");
    
    cart = [];
    loadCart();
    loadReviews();
    loadProducts().then(() => {
      loadDashboardData();
      renderShopGrid();
      populateReviewsDropdown();
      renderReviews();
      renderAdminDashboard();
      showNotification("Demo data has been reset to defaults.", "warning");
    });
  });

  // Admin Dashboard views tab toggle
  document.querySelectorAll(".dashboard-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".dashboard-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const targetView = tab.getAttribute("data-view");
      document.querySelectorAll(".dashboard-view").forEach(v => v.classList.remove("active"));
      document.getElementById(targetView).classList.add("active");
    });
  });

  // Admin Add Product Form / Modal Opening
  document.getElementById("admin-add-product-btn").addEventListener("click", () => {
    openProductEditor(null);
  });
  
  document.getElementById("editor-close").addEventListener("click", () => {
    toggleProductEditorModal(false);
  });

  // Product Editor Form Submission
  document.getElementById("product-editor-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    const indexStr = document.getElementById("editor-product-index").value;
    const name = document.getElementById("editor-name").value;
    const category = document.getElementById("editor-category").value;
    const price = parseInt(document.getElementById("editor-price").value);
    const origPriceInput = document.getElementById("editor-orig-price").value;
    const originalPrice = origPriceInput ? parseInt(origPriceInput) : price;
    const image = document.getElementById("editor-image").value;
    const wood_type = document.getElementById("editor-wood").value;
    const dimensions = document.getElementById("editor-dimensions").value;
    const description = document.getElementById("editor-desc").value;
    
    const discount = originalPrice > price ? Math.round((1 - price / originalPrice) * 100) : 0;
    
    const productData = {
      name,
      title: `${name} | Solid Sheesham Wood Premium Furniture`,
      price,
      original_price: originalPrice,
      discount,
      image,
      rating: 4.5,
      reviews: 1,
      category,
      description,
      dimensions,
      wood_type,
      assembly: "Minimal Assembly Required"
    };
    
    if (indexStr === "") {
      products.push(productData);
      showNotification("New product added to catalog!", "success");
    } else {
      const idx = parseInt(indexStr);
      products[idx] = {
        ...products[idx],
        ...productData
      };
      showNotification("Product updated successfully!", "success");
    }
    
    localStorage.setItem("products", JSON.stringify(products));
    toggleProductEditorModal(false);
    
    renderShopGrid();
    renderAdminCatalogTable();
    populateReviewsDropdown(); // Re-populate reviews product list
  });

  // Submit Customer Review Form Listener
  const addReviewForm = document.getElementById("add-review-form");
  if (addReviewForm) {
    addReviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("rev-name").value;
      const productName = document.getElementById("rev-product").value;
      const ratingVal = parseFloat(document.getElementById("rev-rating").value);
      const location = document.getElementById("rev-location").value;
      const rawDate = document.getElementById("rev-date").value;
      const text = document.getElementById("rev-text").value;
      
      // format date from YYYY-MM-DD to Month DD, YYYY
      const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
      const formattedDate = new Date(rawDate).toLocaleDateString('en-US', dateOptions);
      
      const newReview = {
        name,
        product: productName,
        rating: ratingVal,
        location,
        date: formattedDate,
        text
      };
      
      reviewsList.unshift(newReview);
      localStorage.setItem("reviews", JSON.stringify(reviewsList));
      
      // Find matching product in catalog and recalculate star rating
      const prodIdx = products.findIndex(p => p.name === productName);
      if (prodIdx !== -1) {
        const prod = products[prodIdx];
        const currentSum = prod.rating * prod.reviews;
        prod.reviews += 1;
        prod.rating = parseFloat(((currentSum + ratingVal) / prod.reviews).toFixed(1));
        
        localStorage.setItem("products", JSON.stringify(products));
        renderShopGrid(); // Renders the new ratings onto shop cards
      }
      
      renderReviews();
      showNotification("Thank you! Your testimonial has been verified & published.", "success");
      
      addReviewForm.reset();
      
      // Reset stars input to default 5 stars active
      const stars = document.querySelectorAll(".star-input-btn");
      stars.forEach(s => {
        s.classList.add("active");
        s.setAttribute("fill", "currentColor");
      });
      document.getElementById("rev-rating").value = "5";
    });
  }

  // Newsletter Form
  document.getElementById("newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    showNotification("Subscribed! Thank you for joining Enfurnish.", "success");
    document.getElementById("newsletter-form").reset();
  });
}

// Router SPA page switching
// Router SPA page switching
function switchPage(pageId) {
  document.querySelectorAll(".page-section").forEach(sec => {
    sec.classList.remove("active");
  });
  
  const targetSec = document.getElementById(pageId);
  if (targetSec) {
    targetSec.classList.add("active");
    window.scrollTo(0, 0);
  }
  
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.remove("active");
  });
  
  if (pageId === "page-shop") {
    document.getElementById("link-shop").classList.add("active");
  } else if (pageId === "page-custom") {
    document.getElementById("link-custom").classList.add("active");
  } else if (pageId === "page-admin") {
    document.getElementById("link-admin").classList.add("active");
  }

  // Refresh ScrollTrigger to recalculate heights when section display changes
  if (typeof ScrollTrigger !== 'undefined') {
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }
}

// Toggle drawer state
window.toggleCartDrawer = function(open) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  
  if (open) {
    renderCartDrawerItems();
    drawer.classList.add("active");
    backdrop.classList.add("active");
  } else {
    drawer.classList.remove("active");
    backdrop.classList.remove("active");
  }
};

// Toggle detail modal
let currentDetailProduct = null;
window.toggleDetailModal = function(open, productIndex = null) {
  const modal = document.getElementById("product-detail-modal");
  const backdrop = document.getElementById("product-modal-backdrop");
  
  if (open && productIndex !== null) {
    const product = products[productIndex];
    currentDetailProduct = { ...product, index: productIndex };
    
    document.getElementById("modal-img").src = product.image;
    document.getElementById("modal-cat").textContent = product.category;
    document.getElementById("modal-title").textContent = product.name;
    document.getElementById("modal-rating-val").textContent = product.rating;
    document.getElementById("modal-reviews-count").textContent = `(${product.reviews} reviews)`;
    document.getElementById("modal-price-val").textContent = `₹${product.price.toLocaleString("en-IN")}`;
    document.getElementById("modal-orig-price-val").textContent = `₹${product.original_price.toLocaleString("en-IN")}`;
    document.getElementById("modal-discount-val").textContent = `${product.discount}% OFF`;
    document.getElementById("modal-desc").textContent = product.description;
    
    document.getElementById("modal-spec-wood").textContent = product.wood_type || "Solid Sheesham Wood";
    document.getElementById("modal-spec-dim").textContent = product.dimensions || "36 x 24 x 18 inches";
    document.getElementById("modal-spec-assembly").textContent = product.assembly || "Minimal Assembly Required";
    
    document.getElementById("modal-qty-count").textContent = "1";
    
    modal.classList.add("active");
    backdrop.classList.add("active");
    
    // GSAP Animate Modal open
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(".product-modal", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.2)" });
    }
  } else {
    if (typeof gsap !== 'undefined') {
      gsap.to(".product-modal", {
        scale: 0.85,
        opacity: 0,
        duration: 0.35,
        ease: "power2.inOut",
        onComplete: () => {
          modal.classList.remove("active");
          backdrop.classList.remove("active");
          gsap.set(".product-modal", { clearProps: "transform,opacity" });
        }
      });
    } else {
      modal.classList.remove("active");
      backdrop.classList.remove("active");
    }
  }
};

// Set up detailed modal qty controls
document.getElementById("modal-qty-minus").addEventListener("click", () => {
  const countEl = document.getElementById("modal-qty-count");
  let val = parseInt(countEl.textContent);
  if (val > 1) {
    countEl.textContent = val - 1;
  }
});

document.getElementById("modal-qty-plus").addEventListener("click", () => {
  const countEl = document.getElementById("modal-qty-count");
  let val = parseInt(countEl.textContent);
  countEl.textContent = val + 1;
});

document.getElementById("modal-add-to-cart").addEventListener("click", () => {
  if (currentDetailProduct) {
    const qty = parseInt(document.getElementById("modal-qty-count").textContent);
    addToCart(currentDetailProduct.index, qty);
    toggleDetailModal(false);
  }
});


// Render Shop Catalog Grid
function renderShopGrid(filterCategory = "All") {
  const grid = document.getElementById("products-grid-container");
  if (!grid) return;
  
  const searchQuery = document.getElementById("catalog-search").value.toLowerCase();
  const sortOption = document.getElementById("catalog-sort").value;
  
  let filtered = products.filter(p => {
    const matchesCategory = filterCategory === "All" || p.category === filterCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.title.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });
  
  if (sortOption === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortOption === "discount") {
    filtered.sort((a, b) => b.discount - a.discount);
  } else {
    filtered.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  }
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <i data-lucide="info" style="width: 48px; height: 48px; margin-bottom: 16px;"></i>
        <h3>No products found</h3>
        <p>Try refining your search terms or selecting another category.</p>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }
  
  grid.innerHTML = filtered.map(product => {
    const originalIndex = products.findIndex(p => p.name === product.name);
    const isWished = localStorage.getItem(`wished_${originalIndex}`) === "true";
    const wishedClass = isWished ? "active" : "";
    const wishedIconFill = isWished ? "currentColor" : "none";
    
    return `
      <div class="product-card" data-prod-idx="${originalIndex}">
        <div class="product-image-box">
          <img src="${product.image}" alt="${product.name}" loading="lazy" class="prod-card-img">
          
          <div class="product-badges">
            ${product.discount > 20 ? `<span class="badge badge-sale">${product.discount}% OFF</span>` : ""}
            <span class="badge badge-tag">${product.category}</span>
          </div>
          
          <button class="product-wishlist ${wishedClass}" onclick="toggleWishlist(${originalIndex}, event)" aria-label="Add to wishlist">
            <i data-lucide="heart" fill="${wishedIconFill}"></i>
          </button>
        </div>
        
        <div class="product-info">
          <div class="product-meta">
            <span style="font-weight: 500; font-size: 0.8rem; color: var(--text-muted);">${product.wood_type || "Sheesham Wood"}</span>
            <div class="product-rating">
              <i data-lucide="star" fill="currentColor" style="width: 13px; height: 13px;"></i>
              <strong>${product.rating}</strong>
              <span>(${product.reviews})</span>
            </div>
          </div>
          
          <h3>${product.name}</h3>
          
          <div class="product-price-row">
            <span class="current-price">₹${product.price.toLocaleString("en-IN")}</span>
            ${product.original_price > product.price ? `<span class="original-price">₹${product.original_price.toLocaleString("en-IN")}</span>` : ""}
            ${product.discount > 0 ? `<span class="discount-text">${product.discount}% off</span>` : ""}
          </div>
          
          <div class="product-actions">
            <button class="btn btn-primary btn-add-to-cart" onclick="addToCart(${originalIndex}, 1, event)">
              <i data-lucide="shopping-cart" style="width: 16px; height: 16px;"></i> Add to Cart
            </button>
            <button class="btn btn-outline" onclick="toggleDetailModal(true, ${originalIndex})" title="View Details">
              <i data-lucide="eye" style="width: 16px; height: 16px;"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  // Re-animate product grid entries on filter/sort
  if (typeof gsap !== 'undefined') {
    gsap.from(".product-card", {
      scale: 0.95,
      y: 30,
      opacity: 0,
      duration: 0.4,
      stagger: 0.05,
      ease: "power2.out"
    });
  }
}

// Handle Wishlist Toggle
window.toggleWishlist = function(index, event) {
  if (event) event.stopPropagation();
  const key = `wished_${index}`;
  const isWished = localStorage.getItem(key) === "true";
  
  // Update state in localStorage
  if (isWished) {
    localStorage.setItem(key, "false");
    showNotification("Removed from wishlist", "warning");
  } else {
    localStorage.setItem(key, "true");
    showNotification("Added to wishlist", "success");
  }
  
  // Find all corresponding wishlist button elements for this product and toggle classes/fills in-place
  const buttons = document.querySelectorAll(`.product-card[data-prod-idx="${index}"] .product-wishlist`);
  buttons.forEach(btn => {
    if (isWished) {
      btn.classList.remove("active");
      const icon = btn.querySelector("svg");
      if (icon) icon.setAttribute("fill", "none");
    } else {
      btn.classList.add("active");
      const icon = btn.querySelector("svg");
      if (icon) icon.setAttribute("fill", "currentColor");
    }
  });
};


// Add product to cart (with fly animation)
window.addToCart = function(productIndex, qty = 1, event = null) {
  if (event) event.stopPropagation();
  
  const product = products[productIndex];
  if (!product) return;
  
  // Try triggering flying animation
  if (typeof gsap !== 'undefined') {
    let startImgEl = null;
    const modalActive = document.getElementById("product-detail-modal").classList.contains("active");
    
    if (modalActive) {
      startImgEl = document.getElementById("modal-img");
    } else {
      const card = document.querySelector(`.product-card[data-prod-idx="${productIndex}"]`);
      startImgEl = card ? card.querySelector(".prod-card-img") : null;
    }
    
    const cartButton = document.getElementById("cart-toggle");
    if (startImgEl && cartButton) {
      animateFlyToCart(startImgEl, cartButton);
    }
  }
  
  const existingItem = cart.find(item => item.name === product.name);
  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.push({
      productIndex: productIndex,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: qty
    });
  }
  
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
};

// flying animation utility
function animateFlyToCart(startImgEl, targetEl) {
  // Clone image
  const clone = document.createElement("img");
  clone.src = startImgEl.src;
  clone.className = "flying-cart-item";
  document.body.appendChild(clone);
  
  const startRect = startImgEl.getBoundingClientRect();
  const targetRect = targetEl.getBoundingClientRect();
  
  // Set initial position
  gsap.set(clone, {
    x: startRect.left + startRect.width / 2,
    y: startRect.top + startRect.height / 2,
    scale: 1,
    opacity: 0.9,
    rotation: 0
  });
  
  // Timeline fly path
  const tl = gsap.timeline({
    onComplete: () => {
      clone.remove();
      // Shake the cart bag icon
      gsap.fromTo("#cart-toggle", 
        { scale: 1 }, 
        { scale: 1.25, duration: 0.15, yoyo: true, repeat: 1, ease: "power1.inOut" }
      );
      showNotification(`Added item to cart!`, "success");
      renderCartDrawerItems();
    }
  });
  
  tl.to(clone, {
    x: targetRect.left + targetRect.width / 2,
    y: targetRect.top + targetRect.height / 2,
    scale: 0.1,
    opacity: 0.3,
    rotation: 360,
    duration: 0.85,
    ease: "power2.inOut"
  });
}

// Update cart counter badge
function updateCartBadge() {
  const badge = document.getElementById("cart-badge-count");
  if (!badge) return;
  
  let count = 0;
  cart.forEach(item => {
    count += item.quantity;
  });
  
  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";
}

// Render shopping cart items
function renderCartDrawerItems() {
  const container = document.getElementById("cart-items-container");
  const footerBox = document.getElementById("cart-footer-box");
  if (!container) return;
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i data-lucide="shopping-cart"></i>
        <h3>Your cart is empty</h3>
        <p>Premium seasoned furniture pieces are waiting for you in our shop.</p>
        <button class="btn btn-outline" onclick="toggleCartDrawer(false)">Return to Store</button>
      </div>
    `;
    footerBox.style.display = "none";
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }
  
  footerBox.style.display = "block";
  let subtotal = 0;
  
  container.innerHTML = cart.map((item, index) => {
    subtotal += item.price * item.quantity;
    
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price.toLocaleString("en-IN")}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateCartQty(${index}, -1)"><i data-lucide="minus" style="width: 12px; height: 12px;"></i></button>
            <span style="font-weight:600; font-size: 0.9rem;">${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartQty(${index}, 1)"><i data-lucide="plus" style="width: 12px; height: 12px;"></i></button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeCartItem(${index})" title="Remove item">
          <i data-lucide="trash-2" style="width: 18px; height: 18px;"></i>
        </button>
      </div>
    `;
  }).join("");
  
  document.getElementById("cart-subtotal-price").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  document.getElementById("cart-total-price").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// Adjust Qty in cart
window.updateCartQty = function(index, delta) {
  if (!cart[index]) return;
  cart[index].quantity += delta;
  
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawerItems();
  
  // If checkout page is active, refresh checkout page to keep values synchronized
  const checkoutPage = document.getElementById("page-checkout");
  if (checkoutPage && checkoutPage.classList.contains("active")) {
    renderCheckoutPage();
  }
};

// Remove item from cart
window.removeCartItem = function(index) {
  if (!cart[index]) return;
  showNotification(`Removed "${cart[index].name}" from cart`, "warning");
  cart.splice(index, 1);
  
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawerItems();
  
  // If checkout page is active, refresh checkout page to keep values synchronized
  const checkoutPage = document.getElementById("page-checkout");
  if (checkoutPage && checkoutPage.classList.contains("active")) {
    renderCheckoutPage();
  }
};


// Checkout Page rendering
function renderCheckoutPage() {
  const listContainer = document.getElementById("checkout-items-list");
  if (!listContainer) return;
  
  listContainer.innerHTML = cart.map(item => {
    return `
      <div class="checkout-item">
        <span class="checkout-item-name">${item.name} <strong style="color:var(--text);">x ${item.quantity}</strong></span>
        <span class="checkout-item-total">₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
      </div>
    `;
  }).join("");
  
  updateCheckoutTotals();
}

function updateCheckoutTotals() {
  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.quantity;
  });
  
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
  const onlineDiscountRow = document.getElementById("checkout-online-discount-row");
  
  let discount = 0;
  if (paymentMethod === "card") {
    discount = Math.round(subtotal * 0.02); 
    onlineDiscountRow.style.display = "flex";
    document.getElementById("checkout-online-discount").textContent = `-₹${discount.toLocaleString("en-IN")}`;
  } else {
    onlineDiscountRow.style.display = "none";
  }
  
  const finalTotal = subtotal - discount;
  const gstAmount = Math.round(finalTotal - (finalTotal / 1.18)); 
  
  document.getElementById("checkout-subtotal").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  document.getElementById("checkout-gst").textContent = `₹${gstAmount.toLocaleString("en-IN")}`;
  document.getElementById("checkout-grand-total").textContent = `₹${finalTotal.toLocaleString("en-IN")}`;
}

// GSAP Scrolling Animations Setup
function initGSAPAnimations() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("GSAP / ScrollTrigger not loaded.");
    return;
  }
  
  gsap.registerPlugin(ScrollTrigger);

  // 1. Hero Entrance
  gsap.from(".hero-content > *", {
    y: 50,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15,
    ease: "power3.out"
  });

  gsap.from(".hero-image-container", {
    scale: 1.08,
    opacity: 0,
    duration: 1.3,
    ease: "power2.out",
    delay: 0.2
  });

  // 2. Features staggered reveal
  gsap.from(".feature-card", {
    scrollTrigger: {
      trigger: ".features",
      start: "top 85%"
    },
    y: 60,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: "power2.out"
  });

  // 3. Immersive Pinned Woodcraft steps activation scroll trigger (Desktop-only)
  if (window.innerWidth > 768) {
    // Set starting states
    gsap.set(".lifecycle-phase", { opacity: 0 });
    gsap.set(".lifecycle-phase[data-phase='1']", { opacity: 1 });
    gsap.set(".lifecycle-phase > *", { opacity: 0, x: -40 });
    gsap.set(".lifecycle-phase[data-phase='1'] > *", { opacity: 1, x: 0 });
    
    gsap.set(".lifecycle-glow", { opacity: 0 });
    gsap.set(".glow-phase-1", { opacity: 1 });
    
    gsap.set(".lifecycle-img-layer", { opacity: 0, zIndex: 1 });
    gsap.set("#lifecycle-img-1", { opacity: 1, zIndex: 2 });
    gsap.set("#lifecycle-img-1 img", { scale: 1.0 });
    
    gsap.set("#lifecycle-img-2", { opacity: 0 });
    gsap.set("#lifecycle-img-2 img", { scale: 1.15 });
    gsap.set("#lifecycle-img-2 .heat-overlay", { opacity: 0 });
    gsap.set("#lifecycle-img-2 .steam-container", { opacity: 0 });
    
    gsap.set("#lifecycle-img-3", { opacity: 0 });
    gsap.set("#lifecycle-img-3 .final-planks-img", { opacity: 0 });
    gsap.set("#lifecycle-img-3 .piece-plank-1", { yPercent: -100, opacity: 0 });
    gsap.set("#lifecycle-img-3 .piece-plank-2", { yPercent: 100, opacity: 0 });
    gsap.set("#lifecycle-img-3 .piece-plank-3", { yPercent: -100, opacity: 0 });
    gsap.set("#lifecycle-img-3 .piece-plank-4", { yPercent: 100, opacity: 0 });
    
    gsap.set("#lifecycle-img-4", { opacity: 0 });
    gsap.set("#lifecycle-img-4 .final-chair-img", { opacity: 0 });
    gsap.set("#lifecycle-img-4 .piece-back", { yPercent: -120, opacity: 0 });
    gsap.set("#lifecycle-img-4 .piece-seat", { scale: 0.4, opacity: 0 });
    gsap.set("#lifecycle-img-4 .piece-legs-left", { xPercent: -120, yPercent: 50, opacity: 0 });
    gsap.set("#lifecycle-img-4 .piece-legs-right", { xPercent: 120, yPercent: 50, opacity: 0 });
    
    gsap.set("#lifecycle-progress-fill", { width: "0%" });

    const lifecycleTl = gsap.timeline({
      scrollTrigger: {
        id: "lifecycle-pin",
        trigger: "#craftsmanship-section",
        start: "top 80px",
        end: "+=3200", // Increased scroll range slightly for richer holds
        scrub: 1.2, // Slightly smoother scrubbing for cinematic video feel
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const prog = self.progress;
          let activePhase = 1;
          if (prog < 0.28) {
            activePhase = 1;
          } else if (prog >= 0.28 && prog < 0.62) {
            activePhase = 2;
          } else if (prog >= 0.62 && prog < 0.90) {
            activePhase = 3;
          } else {
            activePhase = 4;
          }
          
          document.querySelectorAll(".indicator-step").forEach((step, idx) => {
            if (idx + 1 === activePhase) {
              step.classList.add("active");
            } else {
              step.classList.remove("active");
            }
          });
        }
      }
    });

    // STEP 1 -> STEP 2 (Logs to Kiln Seasoning/Drying)
    lifecycleTl
      // Outgoing: Phase 1 text slides right/fades out
      .to(".lifecycle-phase[data-phase='1'] > *", { opacity: 0, x: 40, stagger: 0.05, duration: 0.8 })
      .set(".lifecycle-phase[data-phase='1']", { opacity: 0 })
      
      // Ambient glow transition
      .to(".glow-phase-1", { opacity: 0, duration: 1.0 }, "<")
      .to(".glow-phase-2", { opacity: 1, duration: 1.0 }, "<")
      
      // Progress line fill
      .to("#lifecycle-progress-fill", { width: "33.3%", duration: 1.0 }, "<")
      
      // Visual transition: Fade out logs 1, Zoom/Fade in kiln logs 2
      .to("#lifecycle-img-1", { opacity: 0, duration: 0.8 }, "<")
      .to("#lifecycle-img-1 img", { scale: 1.06, duration: 1.0 }, "<")
      .set("#lifecycle-img-2", { opacity: 1, zIndex: 2 }, "<")
      .to("#lifecycle-img-2 img", { scale: 1.0, duration: 1.4 }, "<")
      .to("#lifecycle-img-2 .heat-overlay", { opacity: 1, duration: 1.2 }, "<")
      .to("#lifecycle-img-2 .steam-container", { opacity: 1, duration: 1.2 }, "<")
      
      // Incoming: Phase 2 text fades in from left
      .set(".lifecycle-phase[data-phase='2']", { opacity: 1 })
      .to(".lifecycle-phase[data-phase='2'] > *", { opacity: 1, x: 0, stagger: 0.12, duration: 0.8 })
      
      // Hold Stage 2
      .to({}, { duration: 0.8 })

      // STEP 2 -> STEP 3 (Seasoned Logs sliced into Planks)
      .to(".lifecycle-phase[data-phase='2'] > *", { opacity: 0, x: 40, stagger: 0.05, duration: 0.8 })
      .set(".lifecycle-phase[data-phase='2']", { opacity: 0 })
      
      .to(".glow-phase-2", { opacity: 0, duration: 1.0 }, "<")
      .to(".glow-phase-3", { opacity: 1, duration: 1.0 }, "<")
      
      .to("#lifecycle-progress-fill", { width: "66.6%", duration: 1.0 }, "<")
      
      // Visual transition: Slide out kiln logs, slide in plank slices
      .to("#lifecycle-img-2", { opacity: 0, duration: 0.8 }, "<")
      .set("#lifecycle-img-3", { opacity: 1, zIndex: 3 }, "<")
      .to("#lifecycle-img-3 .piece-plank-1", { yPercent: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, "<")
      .to("#lifecycle-img-3 .piece-plank-2", { yPercent: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, "<+0.1")
      .to("#lifecycle-img-3 .piece-plank-3", { yPercent: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, "<")
      .to("#lifecycle-img-3 .piece-plank-4", { yPercent: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, "<+0.1")
      
      // Final merge of plank pieces into solid image
      .to("#lifecycle-img-3 .final-planks-img", { opacity: 1, duration: 0.3 })
      .set("#lifecycle-img-3 .plank-piece", { opacity: 0 })
      
      // Incoming: Phase 3 text
      .set(".lifecycle-phase[data-phase='3']", { opacity: 1 })
      .to(".lifecycle-phase[data-phase='3'] > *", { opacity: 1, x: 0, stagger: 0.12, duration: 0.8 })
      
      // Hold Stage 3
      .to({}, { duration: 0.8 })

      // STEP 3 -> STEP 4 (Planks assembled into Chair)
      .to(".lifecycle-phase[data-phase='3'] > *", { opacity: 0, x: 40, stagger: 0.05, duration: 0.8 })
      .set(".lifecycle-phase[data-phase='3']", { opacity: 0 })
      
      .to(".glow-phase-3", { opacity: 0, duration: 1.0 }, "<")
      .to(".glow-phase-4", { opacity: 1, duration: 1.0 }, "<")
      
      .to("#lifecycle-progress-fill", { width: "100%", duration: 1.0 }, "<")
      
      // Visual transition: Fade/dissolve planks, fly in chair pieces
      .to("#lifecycle-img-3", { opacity: 0, duration: 0.8 }, "<")
      .set("#lifecycle-img-4", { opacity: 1, zIndex: 4 }, "<")
      
      // Chair pieces fly together from different directions
      .to("#lifecycle-img-4 .piece-back", { yPercent: 0, opacity: 1, duration: 1.3, ease: "back.out(0.8)" }, "<")
      .to("#lifecycle-img-4 .piece-legs-left", { xPercent: 0, yPercent: 0, opacity: 1, duration: 1.3, ease: "back.out(0.8)" }, "<")
      .to("#lifecycle-img-4 .piece-legs-right", { xPercent: 0, yPercent: 0, opacity: 1, duration: 1.3, ease: "back.out(0.8)" }, "<")
      .to("#lifecycle-img-4 .piece-seat", { scale: 1.0, opacity: 1, duration: 1.1, ease: "power2.out" }, "<+0.15")
      
      // Final merge of chair parts into solid chair image
      .to("#lifecycle-img-4 .final-chair-img", { opacity: 1, duration: 0.3 })
      .set("#lifecycle-img-4 .chair-piece", { opacity: 0 })
      
      // Incoming: Phase 4 text
      .set(".lifecycle-phase[data-phase='4']", { opacity: 1 })
      .to(".lifecycle-phase[data-phase='4'] > *", { opacity: 1, x: 0, stagger: 0.12, duration: 0.8 })
      
      // Hold Stage 4
      .to({}, { duration: 1.0 });
  } else {
    // Mobile fallback: click-to-activate interface and scroll indicator triggers
    activateMobilePhase(1);
    
    // Add ScrollTrigger on individual phases for natural reading activation on mobile
    document.querySelectorAll(".lifecycle-phase").forEach((phase, idx) => {
      ScrollTrigger.create({
        trigger: phase,
        start: "top 75%",
        end: "bottom 25%",
        onEnter: () => activateMobilePhase(idx + 1),
        onEnterBack: () => activateMobilePhase(idx + 1)
      });
    });
  }

  // Bind click event listeners to indicator steps for easy navigation
  document.querySelectorAll(".indicator-step").forEach((step, idx) => {
    step.addEventListener("click", () => {
      if (window.innerWidth > 768) {
        // Desktop: Scroll smooth to the correct progress offset
        const trigger = ScrollTrigger.getById("lifecycle-pin");
        if (trigger) {
          const start = trigger.start;
          const end = trigger.end;
          // Calculate scroll target based on phase index (0 to 3)
          const targetScroll = start + (idx / 3) * (end - start);
          const scrollTargetEl = document.scrollingElement || document.documentElement;
          gsap.to(scrollTargetEl, {
            scrollTop: targetScroll + 2, // adding a tiny buffer to trigger boundary
            duration: 0.8,
            ease: "power2.out"
          });
        }
      } else {
        // Mobile: directly toggle tab
        activateMobilePhase(idx + 1);
      }
    });
  });
}

// Warm light and visual phase toggle for mobile screens
function activateMobilePhase(phaseNum) {
  // Update indicator steps active state
  document.querySelectorAll(".indicator-step").forEach((step, idx) => {
    if (idx + 1 === phaseNum) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
  });

  // Animate progress line width
  const progressPercent = ((phaseNum - 1) / 3) * 100;
  gsap.to("#lifecycle-progress-fill", { width: `${progressPercent}%`, duration: 0.4, ease: "power2.out" });

  // Cross-fade background glow lights
  document.querySelectorAll(".lifecycle-glow").forEach((glow, idx) => {
    if (idx + 1 === phaseNum) {
      gsap.to(glow, { opacity: 1, duration: 0.5 });
    } else {
      gsap.to(glow, { opacity: 0, duration: 0.5 });
    }
  });

  // Cross-fade text blocks
  document.querySelectorAll(".lifecycle-phase").forEach((phase, idx) => {
    if (idx + 1 === phaseNum) {
      phase.classList.add("active");
      gsap.fromTo(phase, 
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }
      );
    } else {
      phase.classList.remove("active");
      gsap.to(phase, { opacity: 0, duration: 0.2 });
    }
  });

  // Reset desktop piece/effect states for mobile viewing
  gsap.set(".plank-piece", { opacity: 0 });
  gsap.set(".chair-piece", { opacity: 0 });
  gsap.set(".final-planks-img", { opacity: 1 });
  gsap.set(".final-chair-img", { opacity: 1 });
  gsap.set(".heat-overlay", { opacity: 0 });
  gsap.set(".steam-container", { opacity: 0 });

  document.querySelectorAll(".lifecycle-img-layer").forEach((layer, idx) => {
    if (idx + 1 === phaseNum) {
      layer.classList.add("active");
      // Reset layout variables that desktop ScrollTrigger alters
      gsap.set(layer, { clipPath: "none", zIndex: 10 });
      gsap.fromTo(layer, 
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: "power2.out" }
      );
      
      // If phase 2, let mobile users see heat overlay pulsing gently
      if (phaseNum === 2) {
        gsap.to(".heat-overlay", { opacity: 0.8, duration: 0.5 });
      }
    } else {
      layer.classList.remove("active");
      gsap.to(layer, { opacity: 0, duration: 0.3, zIndex: 1 });
    }
  });
}

// Interactive 3D Wireframe Preview Box Setup
let boxRotationTween = null;
function init3DBox() {
  const lSlider = document.getElementById("custom-length");
  const wSlider = document.getElementById("custom-width");
  const hSlider = document.getElementById("custom-height");
  
  if (!lSlider || !wSlider || !hSlider) return;

  const updatePrev = () => {
    const l = lSlider.value;
    const w = wSlider.value;
    const h = hSlider.value;
    
    document.getElementById("val-length").textContent = l;
    document.getElementById("val-width").textContent = w;
    document.getElementById("val-height").textContent = h;
    
    update3DBoxRender(parseInt(l), parseInt(w), parseInt(h));
  };

  lSlider.addEventListener("input", updatePrev);
  wSlider.addEventListener("input", updatePrev);
  hSlider.addEventListener("input", updatePrev);

  // Auto slow rotate using GSAP on the rotator wrapper (preserves X tilt)
  if (typeof gsap !== 'undefined') {
    boxRotationTween = gsap.to("#furniture-3d-rotator", {
      rotationY: 360,
      duration: 15,
      repeat: -1,
      ease: "none"
    });
    
    // Hover interactions
    const container = document.querySelector(".furniture-wireframe-container");
    if (container) {
      container.addEventListener("mouseenter", () => {
        if (boxRotationTween) boxRotationTween.pause();
      });
      container.addEventListener("mouseleave", () => {
        if (boxRotationTween) boxRotationTween.resume();
      });
    }
  }

  // Draw initial state
  updatePrev();
}

// Reset dimension inputs
function resetSliders() {
  document.getElementById("custom-length").value = "45";
  document.getElementById("custom-width").value = "30";
  document.getElementById("custom-height").value = "18";
  
  document.getElementById("val-length").textContent = "45";
  document.getElementById("val-width").textContent = "30";
  document.getElementById("val-height").textContent = "18";
  
  update3DBoxRender(45, 30, 18);
}

function update3DBoxRender(l, w, h) {
  // Scale down inches for cuboid render pixel size (1 inch = ~2.2 pixels)
  const scale = 2.2;
  const W = l * scale;
  const D = w * scale;
  const H = h * scale;

  const box = document.getElementById("furniture-3d-box");
  if (!box) return;

  // Set base size of parent block
  box.style.width = `${W}px`;
  box.style.height = `${H}px`;
  box.style.marginLeft = `-${W/2}px`;
  box.style.marginTop = `-${H/2}px`;

  const front = box.querySelector(".face.front");
  const back = box.querySelector(".face.back");
  const left = box.querySelector(".face.left");
  const right = box.querySelector(".face.right");
  const top = box.querySelector(".face.top");
  const bottom = box.querySelector(".face.bottom");

  // mathematical transform calculations for orthographic coordinates
  // Front: width W, height H
  front.style.width = `${W}px`;
  front.style.height = `${H}px`;
  front.style.transform = `translate3d(0, 0, ${D/2}px)`;

  // Back: width W, height H
  back.style.width = `${W}px`;
  back.style.height = `${H}px`;
  back.style.transform = `rotateY(180deg) translate3d(0, 0, ${D/2}px)`;

  // Left: width D, height H
  left.style.width = `${D}px`;
  left.style.height = `${H}px`;
  left.style.transform = `rotateY(-90deg) translate3d(0, 0, ${W/2}px)`;
  left.style.left = `${(W - D)/2}px`;

  // Right: width D, height H
  right.style.width = `${D}px`;
  right.style.height = `${H}px`;
  right.style.transform = `rotateY(90deg) translate3d(0, 0, ${W/2}px)`;
  right.style.left = `${(W - D)/2}px`;

  // Top: width W, height D
  top.style.width = `${W}px`;
  top.style.height = `${D}px`;
  top.style.transform = `rotateX(90deg) translate3d(0, 0, ${H/2}px)`;
  top.style.top = `${(H - D)/2}px`;

  // Bottom: width W, height D
  bottom.style.width = `${W}px`;
  bottom.style.height = `${D}px`;
  bottom.style.transform = `rotateX(-90deg) translate3d(0, 0, ${H/2}px)`;
  bottom.style.top = `${(H - D)/2}px`;

  // Update text label metrics
  document.getElementById("prev-l").textContent = l;
  document.getElementById("prev-w").textContent = w;
  document.getElementById("prev-h").textContent = h;
}

// --- Merchant Dashboard (Admin Panel) Logic ---
function renderAdminDashboard() {
  loadDashboardData();
  
  let totalRevenue = 0;
  orders.forEach(ord => {
    if (ord.status !== "Cancelled") {
      totalRevenue += ord.amount;
    }
  });
  
  const totalOrders = orders.length;
  const totalInquiries = inquiries.length;
  
  document.getElementById("admin-stat-revenue").textContent = `₹${totalRevenue.toLocaleString("en-IN")}`;
  document.getElementById("admin-stat-orders").textContent = totalOrders;
  document.getElementById("admin-stat-inquiries").textContent = totalInquiries;
  
  renderAdminOrdersTable();
  renderAdminInquiriesTable();
  renderAdminCatalogTable();
}

// 1. Render Orders Table
function renderAdminOrdersTable() {
  const tbody = document.getElementById("admin-orders-tbody");
  if (!tbody) return;
  
  if (orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">No sales orders logged yet.</td></tr>`;
    return;
  }
  
  const sortedOrders = [...orders].reverse();
  
  tbody.innerHTML = sortedOrders.map(ord => {
    let statusClass = "status-pending";
    if (ord.status === "Shipped") statusClass = "status-shipped";
    if (ord.status === "Delivered") statusClass = "status-delivered";
    if (ord.status === "Cancelled") statusClass = "status-cancelled";

    
    return `
      <tr>
        <td style="font-weight: 700;">#${ord.orderId}</td>
        <td>
          <div style="font-weight:600;">${ord.customerName}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">${ord.phone}</div>
        </td>
        <td>${ord.date}</td>
        <td style="font-size:0.9rem; max-width:220px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;" title="${ord.products}">
          ${ord.products}
        </td>
        <td style="font-weight: 700;">₹${ord.amount.toLocaleString("en-IN")}</td>
        <td>
          <select class="status-pill ${statusClass}" onchange="changeOrderStatus('${ord.orderId}', this.value)" style="border:none; cursor:pointer; font-family:var(--font-sans);">
            <option value="Pending" ${ord.status === "Pending" ? "selected" : ""}>Pending</option>
            <option value="Shipped" ${ord.status === "Shipped" ? "selected" : ""}>Shipped</option>
            <option value="Delivered" ${ord.status === "Delivered" ? "selected" : ""}>Delivered</option>
            <option value="Cancelled" ${ord.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
          </select>
        </td>
        <td>
          <button class="admin-action-btn admin-btn-delete" onclick="deleteOrder('${ord.orderId}')">
            <i data-lucide="trash" style="width:14px; height:14px;"></i> Delete
          </button>
        </td>
      </tr>
    `;
  }).join("");
  
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

window.changeOrderStatus = function(orderId, newStatus) {
  const ord = orders.find(o => o.orderId === orderId);
  if (ord) {
    ord.status = newStatus;
    localStorage.setItem("orders", JSON.stringify(orders));
    showNotification(`Order #${orderId} marked as ${newStatus}`, "success");
    renderAdminDashboard();
  }
};

window.deleteOrder = function(orderId) {
  if (confirm(`Are you sure you want to delete order #${orderId} from history?`)) {
    orders = orders.filter(o => o.orderId !== orderId);
    localStorage.setItem("orders", JSON.stringify(orders));
    showNotification(`Order #${orderId} deleted`, "warning");
    renderAdminDashboard();
  }
};

// 2. Render Inquiries Table
function renderAdminInquiriesTable() {
  const tbody = document.getElementById("admin-inquiries-tbody");
  if (!tbody) return;
  
  if (inquiries.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">No custom sizing requests.</td></tr>`;
    return;
  }
  
  const sortedInq = [...inquiries].reverse();
  
  tbody.innerHTML = sortedInq.map((inq, idx) => {
    const isContacted = inq.status === "Contacted";
    const statusClass = isContacted ? "status-delivered" : "status-pending";
    const originalIndex = inquiries.length - 1 - idx;
    
    return `
      <tr>
        <td>${inq.date}</td>
        <td>
          <div style="font-weight:600;">${inq.name}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">${inq.email}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">${inq.phone}</div>
        </td>
        <td><strong>${inq.product}</strong></td>
        <td style="font-weight:600; color:var(--primary-dark);">${inq.dimensions}</td>
        <td>${inq.finish}</td>
        <td style="max-width: 250px; font-size: 0.85rem; line-height: 1.4;">${inq.details || "N/A"}</td>
        <td>
          <button class="status-pill ${statusClass}" onclick="toggleInquiryStatus(${originalIndex})" style="border:none; cursor:pointer;">
            ${inq.status}
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

window.toggleInquiryStatus = function(index) {
  if (inquiries[index]) {
    inquiries[index].status = inquiries[index].status === "Pending" ? "Contacted" : "Pending";
    localStorage.setItem("inquiries", JSON.stringify(inquiries));
    showNotification(`Inquiry status updated to ${inquiries[index].status}`, "success");
    renderAdminDashboard();
  }
};

// 3. Render Catalog Inventory Management
function renderAdminCatalogTable() {
  const tbody = document.getElementById("admin-inventory-tbody");
  if (!tbody) return;
  
  tbody.innerHTML = products.map((prod, index) => {
    return `
      <tr>
        <td>
          <img src="${prod.image}" alt="${prod.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius:4px; border:1px solid var(--border);">
        </td>
        <td style="font-weight:600;">${prod.name}</td>
        <td><span class="badge badge-tag">${prod.category}</span></td>
        <td style="font-weight: 700;">₹${prod.price.toLocaleString("en-IN")}</td>
        <td style="text-decoration:line-through; color:var(--text-muted);">₹${prod.original_price.toLocaleString("en-IN")}</td>
        <td>
          <div style="display:flex; align-items:center; gap:4px; color:#f59e0b;">
            <i data-lucide="star" fill="currentColor" style="width:12px; height:12px;"></i>
            <strong>${prod.rating}</strong>
          </div>
        </td>
        <td>
          <div class="admin-actions-cell">
            <button class="admin-action-btn admin-btn-edit" onclick="openProductEditor(${index})">
              <i data-lucide="edit-3" style="width:12px; height:12px;"></i> Edit
            </button>
            <button class="admin-action-btn admin-btn-delete" onclick="deleteProductCatalog(${index})">
              <i data-lucide="trash" style="width:12px; height:12px;"></i> Delete
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
  
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

window.deleteProductCatalog = function(index) {
  if (confirm(`Are you sure you want to permanently delete "${products[index].name}" from catalog?`)) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    showNotification("Product deleted from catalog", "warning");
    renderShopGrid();
    renderAdminCatalogTable();
    populateReviewsDropdown(); // Re-populate product options in reviews form
  }
};

// Handle product editor modal forms
function toggleProductEditorModal(open) {
  const modal = document.getElementById("admin-product-editor");
  if (open) {
    modal.classList.add("active");
  } else {
    modal.classList.remove("active");
  }
}

window.openProductEditor = function(index = null) {
  const form = document.getElementById("product-editor-form");
  form.reset();
  
  const titleEl = document.getElementById("editor-modal-title");
  const indexEl = document.getElementById("editor-product-index");
  
  if (index === null) {
    titleEl.textContent = "Add New Product";
    indexEl.value = "";
  } else {
    const prod = products[index];
    titleEl.textContent = "Edit Product Details";
    indexEl.value = index;
    
    document.getElementById("editor-name").value = prod.name;
    document.getElementById("editor-category").value = prod.category;
    document.getElementById("editor-price").value = prod.price;
    document.getElementById("editor-orig-price").value = prod.original_price;
    document.getElementById("editor-image").value = prod.image;
    document.getElementById("editor-wood").value = prod.wood_type || "Solid Sheesham Wood";
    document.getElementById("editor-dimensions").value = prod.dimensions || "36 x 24 x 18 inches";
    document.getElementById("editor-desc").value = prod.description || "";
  }
  
  toggleProductEditorModal(true);
};
