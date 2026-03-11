// Sample Product Data (10+ Items)
const products = [
    {
        id: "p1",
        name: "iPhone 15 Pro Max",
        brand: "Apple",
        category: "Phones",
        price: 1199,
        rating: 4.8,
        reviews: 2453,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "6.7-inch Super Retina XDR OLED",
            "Processor": "A17 Pro chip",
            "Camera": "48MP Main | 12MP Ultra Wide | 12MP Telephoto",
            "Battery": "4422 mAh",
            "Storage": "256GB / 512GB / 1TB"
        }
    },
    {
        id: "p2",
        name: "Galaxy S24 Ultra",
        brand: "Samsung",
        category: "Phones",
        price: 1299,
        rating: 4.9,
        reviews: 1892,
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "6.8-inch Dynamic AMOLED 2X",
            "Processor": "Snapdragon 8 Gen 3",
            "Camera": "200MP Main | 50MP Periscope | 12MP Ultra Wide",
            "Battery": "5000 mAh",
            "Storage": "256GB / 512GB / 1TB"
        }
    },
    {
        id: "p3",
        name: "MacBook Pro 16\"",
        brand: "Apple",
        category: "Laptops",
        price: 2499,
        rating: 4.9,
        reviews: 1205,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "16.2-inch Liquid Retina XDR",
            "Processor": "M3 Pro or M3 Max",
            "Memory": "18GB / 36GB / 128GB",
            "Storage": "512GB to 8TB SSD",
            "Ports": "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3"
        }
    },
    {
        id: "p4",
        name: "XPS 15",
        brand: "Dell",
        category: "Laptops",
        price: 1899,
        rating: 4.6,
        reviews: 876,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "15.6-inch OLED Touch 3.5K",
            "Processor": "Intel Core i7-13700H",
            "Memory": "16GB / 32GB DDR5",
            "Storage": "1TB PCIe NVMe SSD",
            "Graphics": "NVIDIA GeForce RTX 4060"
        }
    },
    {
        id: "p5",
        name: "Sony WH-1000XM5",
        brand: "Sony",
        category: "Gadgets",
        price: 398,
        rating: 4.7,
        reviews: 3412,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Type": "Over-Ear Wireless",
            "Noise Cancelling": "Industry-leading Dual Noise Sensor",
            "Battery Life": "Up to 30 hours",
            "Charging": "3 min charge = 3 hours playback",
            "Weight": "250g"
        }
    },
    {
        id: "p6",
        name: "Pixel 8 Pro",
        brand: "Google",
        category: "Phones",
        price: 999,
        rating: 4.5,
        reviews: 1543,
        image: "https://images.unsplash.com/photo-1596742578443-7682ef5251cd?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "6.7-inch Super Actua OLED (1-120Hz)",
            "Processor": "Google Tensor G3",
            "Camera": "50MP Wide | 48MP Ultra Wide | 48MP Telephoto",
            "Battery": "5050 mAh",
            "Storage": "128GB / 256GB / 512GB"
        }
    },
    {
        id: "p7",
        name: "AirPods Pro (2nd Gen)",
        brand: "Apple",
        category: "Gadgets",
        price: 249,
        rating: 4.8,
        reviews: 5890,
        image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Type": "In-Ear Wireless",
            "Chip": "Apple H2",
            "Noise Cancelling": "Active Noise Cancellation with Adaptive Audio",
            "Battery Life": "Up to 6 hours (30 hours with case)",
            "Protection": "IP54 Dust and Water Resistant"
        }
    },
    {
        id: "p8",
        name: "ROG Zephyrus G14",
        brand: "ASUS",
        category: "Laptops",
        price: 1599,
        rating: 4.7,
        reviews: 654,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "14-inch QHD+ 165Hz ROG Nebula Display",
            "Processor": "AMD Ryzen 9 7940HS",
            "Memory": "16GB DDR5",
            "Storage": "1TB PCIe 4.0 SSD",
            "Graphics": "NVIDIA GeForce RTX 4060"
        }
    },
    {
        id: "p9",
        name: "Apple Watch Series 9",
        brand: "Apple",
        category: "Gadgets",
        price: 399,
        rating: 4.6,
        reviews: 2109,
        image: "https://images.unsplash.com/photo-1434493789847-2f02b0c3866c?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "Always-On Retina display, up to 2000 nits",
            "Processor": "S9 SiP",
            "Sensors": "Blood Oxygen, ECG, Temperature",
            "Battery Life": "Up to 18 hours",
            "Features": "Double tap gesture, Precision Finding"
        }
    },
    {
        id: "p10",
        name: "Galaxy Tab S9 Ultra",
        brand: "Samsung",
        category: "Gadgets",
        price: 1199,
        rating: 4.8,
        reviews: 432,
        image: "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "14.6-inch Dynamic AMOLED 2X 120Hz",
            "Processor": "Snapdragon 8 Gen 2 for Galaxy",
            "Memory": "12GB / 16GB RAM",
            "Storage": "256GB / 512GB / 1TB",
            "Accessories": "S Pen included, IP68 rated"
        }
    },
    {
        id: "p11",
        name: "Nintendo Switch OLED",
        brand: "Nintendo",
        category: "Gadgets",
        price: 349,
        rating: 4.9,
        reviews: 8530,
        image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&q=80&w=600",
        specs: {
            "Display": "7-inch OLED screen",
            "Storage": "64GB Internal Storage",
            "Audio": "Enhanced audio in handheld mode",
            "Stand": "Wide adjustable stand",
            "Dock": "Wired LAN port in dock"
        }
    },
    {
        id: "p12",
        name: "OnePlus 12",
        brand: "OnePlus",
        category: "Phones",
        price: 799,
        rating: 4.5,
        reviews: 820,
        image: "https://images.unsplash.com/photo-1541560052-5e137f229371?auto=format&fit=crop&q=80&w=600",
        specs: {
             "Display": "6.82-inch ProXDR 120Hz",
            "Processor": "Snapdragon 8 Gen 3",
            "Camera": "Hasselblad System: 50MP Main | 64MP Periscope",
            "Battery": "5400 mAh, 100W Fast Charging",
            "Storage": "256GB / 512GB"
        }
    }
];

// App State
let state = {
    products: products,
    filteredProducts: products,
    searchQuery: "",
    filters: {
        categories: ["Phones", "Laptops", "Gadgets"],
        brands: [],
        minPrice: null,
        maxPrice: null
    },
    sort: "featured" // featured, price-low, price-high, rating
};

// DOM Elements
const productsGrid = document.getElementById("productsGrid");
const noResults = document.getElementById("noResults");
const productsStatus = document.getElementById("productsStatus");
const brandFiltersContainer = document.getElementById("brandFilters");
const modalOverlay = document.getElementById("productModal");
const modalDetails = document.getElementById("modalDetails");
const closeModalBtn = document.getElementById("closeModalBtn");

// Initialize App
function init() {
    extractBrands();
    setupEventListeners();
    renderProducts();
}

// Extract brands from products to build filters
function extractBrands() {
    const brands = [...new Set(products.map(p => p.brand))].sort();
    
    brandFiltersContainer.innerHTML = brands.map(brand => `
        <label class="custom-checkbox">
            <input type="checkbox" value="${brand}" class="filter-checkbox" data-type="brand">
            <span class="checkmark"></span>
            ${brand}
        </label>
    `).join('');
    
    // Attach event listeners to new brand checkboxes
    document.querySelectorAll('.filter-checkbox[data-type="brand"]').forEach(cb => {
        cb.addEventListener('change', handleFilterChange);
    });
}

// Handle all filter changes (checkboxes)
function handleFilterChange(e) {
    const type = e.target.dataset.type;
    const value = e.target.value;
    const isChecked = e.target.checked;
    
    if (type === 'category') {
        if (isChecked) {
            state.filters.categories.push(value);
        } else {
            state.filters.categories = state.filters.categories.filter(c => c !== value);
        }
    } else if (type === 'brand') {
        if (isChecked) {
            state.filters.brands.push(value);
        } else {
            state.filters.brands = state.filters.brands.filter(b => b !== value);
        }
    }
    
    applyFilters();
}

// Search functionality
function handleSearch(e) {
    state.searchQuery = e.target.value.toLowerCase().trim();
    // Sync both search inputs (desktop/mobile)
    document.getElementById("searchInput").value = e.target.value;
    if(document.getElementById("mobileSearchInput")) {
        document.getElementById("mobileSearchInput").value = e.target.value;
    }
    applyFilters();
}

// Apply all filters, search, and sort to the dataset
function applyFilters() {
    let result = products;
    
    // Apply Search (Name or Brand)
    if (state.searchQuery) {
        result = result.filter(p => 
            p.name.toLowerCase().includes(state.searchQuery) || 
            p.brand.toLowerCase().includes(state.searchQuery)
        );
    }
    
    // Apply Categories
    if (state.filters.categories.length > 0) {
        result = result.filter(p => state.filters.categories.includes(p.category));
    } else {
        result = []; // If no category selected, show none
    }
    
    // Apply Brands
    if (state.filters.brands.length > 0) {
        result = result.filter(p => state.filters.brands.includes(p.brand));
    }
    
    // Apply Price Range
    if (state.filters.minPrice !== null) {
        result = result.filter(p => p.price >= state.filters.minPrice);
    }
    if (state.filters.maxPrice !== null) {
        result = result.filter(p => p.price <= state.filters.maxPrice);
    }
    
    // Apply Sorting
    switch (state.sort) {
        case 'price-low':
            result.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            result.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            result.sort((a, b) => b.rating - a.rating);
            break;
        case 'featured':
        default:
            // Keeps original order (or you could define a featured flag)
            // Just sorting by ID to maintain consistent default
            result.sort((a, b) => a.id.localeCompare(b.id));
            break;
    }
    
    state.filteredProducts = result;
    renderProducts();
}

// Render the product grid
function renderProducts() {
    productsGrid.innerHTML = "";
    
    productsStatus.textContent = `Showing ${state.filteredProducts.length} of ${products.length} products`;
    
    if (state.filteredProducts.length === 0) {
        productsGrid.style.display = "none";
        noResults.style.display = "block";
        return;
    }
    
    productsGrid.style.display = "grid";
    noResults.style.display = "none";
    
    state.filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.setAttribute("data-id", product.id);
        
        card.innerHTML = `
            <div class="product-badge">${product.category}</div>
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <i class="fa-solid fa-star"></i>
                    <span>${product.rating}</span>
                    <span style="color: var(--text-muted); font-size: 0.8rem;">(${product.reviews})</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">$${product.price}</div>
                    <button class="product-add-btn" aria-label="Add to cart">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Open modal when clicking the card (excluding the add to cart button)
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.product-add-btn')) {
                openProductModal(product.id);
            }
        });
        
        productsGrid.appendChild(card);
    });
}

// Open and populate modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const specsHtml = Object.entries(product.specs).map(([key, value]) => `
        <li>
            <span class="spec-label">${key}</span>
            <span class="spec-value">${value}</span>
        </li>
    `).join('');
    
    modalDetails.innerHTML = `
        <div class="modal-image-col">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-info-col">
            <div class="modal-category">${product.category}</div>
            <h2 class="modal-title">${product.name}</h2>
            <div class="modal-brand">by ${product.brand}</div>
            
            <div class="modal-price-row">
                <div class="modal-price">$${product.price}</div>
                <div class="modal-rating">
                    <i class="fa-solid fa-star"></i> ${product.rating} (${product.reviews} reviews)
                </div>
            </div>
            
            <div class="modal-specs">
                <h3>Specifications</h3>
                <ul class="modal-specs-list">
                    ${specsHtml}
                </ul>
            </div>
            
            <div class="modal-actions">
                <button class="btn-primary"><i class="fa-solid fa-shopping-cart" style="margin-right: 8px;"></i> Add to Cart</button>
                <button class="btn-outline"><i class="fa-regular fa-heart"></i> Save</button>
            </div>
        </div>
    `;
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Event Listeners Setup
function setupEventListeners() {
    // Search inputs
    document.getElementById("searchInput").addEventListener('input', handleSearch);
    if(document.getElementById("mobileSearchInput")) {
         document.getElementById("mobileSearchInput").addEventListener('input', handleSearch);
    }
    
    // Category checkboxes
    document.querySelectorAll('.filter-checkbox[data-type="category"]').forEach(cb => {
        cb.addEventListener('change', handleFilterChange);
    });
    
    // Price Filter
    document.getElementById("applyPriceFilter").addEventListener('click', () => {
        const min = document.getElementById("minPrice").value;
        const max = document.getElementById("maxPrice").value;
        
        state.filters.minPrice = min ? parseFloat(min) : null;
        state.filters.maxPrice = max ? parseFloat(max) : null;
        
        applyFilters();
    });
    
    // Reset Filters
    document.getElementById("resetFilters").addEventListener('click', resetAllFilters);
    document.getElementById("clearSearchFiltersBtn").addEventListener('click', resetAllFilters);
    
    // Sort Select
    document.getElementById("sortSelect").addEventListener('change', (e) => {
        state.sort = e.target.value;
        applyFilters();
    });
    
    // Modal Close
    closeModalBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Mobile Sidebar Toggle
    const sidebar = document.getElementById("sidebarFilters");
    document.getElementById("mobileFilterBtn").addEventListener('click', () => {
        sidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    document.getElementById("closeFiltersBtn").addEventListener('click', () => {
        sidebar.classList.remove('active');
        document.body.style.overflow = '';
    });
}

function resetAllFilters() {
    // Reset inputs
    document.getElementById("searchInput").value = "";
    if(document.getElementById("mobileSearchInput")) document.getElementById("mobileSearchInput").value = "";
    document.getElementById("minPrice").value = "";
    document.getElementById("maxPrice").value = "";
    document.getElementById("sortSelect").value = "featured";
    
    // Reset category checkboxes to default (all checked)
    document.querySelectorAll('.filter-checkbox[data-type="category"]').forEach(cb => {
        cb.checked = true;
    });
    
    // Reset brand checkboxes to default (all unchecked)
    document.querySelectorAll('.filter-checkbox[data-type="brand"]').forEach(cb => {
        cb.checked = false;
    });
    
    // Reset state
    state.searchQuery = "";
    state.filters.categories = ["Phones", "Laptops", "Gadgets"];
    state.filters.brands = [];
    state.filters.minPrice = null;
    state.filters.maxPrice = null;
    state.sort = "featured";
    
    applyFilters();
}

// Start the app
document.addEventListener("DOMContentLoaded", init);
