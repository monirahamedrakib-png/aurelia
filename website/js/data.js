// ============================================
// PRODUCT DATA - EASY TO ADD NEW ITEMS
// ============================================

const productsData = {
    categories: [
        {
            id: "clothing",
            name: "Clothing",
            icon: "👔",
            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop",
            description: "Premium apparel for every occasion",
            badge: "Featured",
            productCount: 6
        },
        {
            id: "watches",
            name: "Watches",
            icon: "⌚",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
            description: "Luxury timepieces that make a statement",
            badge: "New",
            productCount: 3
        },
        {
            id: "accessories",
            name: "Accessories",
            icon: "👜",
            image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop",
            description: "Complete your look with style",
            badge: "Trending",
            productCount: 0
        },
        {
            id: "shoes",
            name: "Shoes",
            icon: "👟",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
            description: "Step out in confidence",
            badge: null,
            productCount: 0
        },
        {
            id: "bags",
            name: "Bags",
            icon: "🎒",
            image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop",
            description: "Carry elegance everywhere",
            badge: "Coming Soon",
            productCount: 0
        },
        {
            id: "jewelry",
            name: "Jewelry",
            icon: "💎",
            image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
            description: "Timeless pieces for every moment",
            badge: null,
            productCount: 0
        }
    ],
    
    products: [
        // ==================== CLOTHING ITEMS ====================
        {
            id: "clt-001",
            name: "Premium Cotton T-Shirt",
            price: 49.99,
            originalPrice: 69.99,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
            category: "clothing",
            tags: ["casual", "summer", "bestseller"],
            colors: ["black", "white", "navy"],
            sizes: ["S", "M", "L", "XL"],
            rating: 4.8,
            reviews: 124
        },
        {
            id: "clt-002",
            name: "Classic Denim Jacket",
            price: 129.99,
            originalPrice: 159.99,
            image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=500&fit=crop",
            category: "clothing",
            tags: ["casual", "denim", "trending"],
            colors: ["blue", "black"],
            sizes: ["S", "M", "L", "XL"],
            rating: 4.9,
            reviews: 89
        },
        {
            id: "clt-003",
            name: "Elegant Silk Blouse",
            price: 89.99,
            originalPrice: 119.99,
            image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop",
            category: "clothing",
            tags: ["formal", "elegant", "new"],
            colors: ["white", "cream", "black"],
            sizes: ["XS", "S", "M", "L"],
            rating: 4.7,
            reviews: 56
        },
        {
            id: "clt-004",
            name: "Tailored Wool Blazer",
            price: 199.99,
            originalPrice: 249.99,
            image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop",
            category: "clothing",
            tags: ["formal", "premium", "bestseller"],
            colors: ["navy", "charcoal", "black"],
            sizes: ["S", "M", "L", "XL"],
            rating: 4.9,
            reviews: 203
        },
        {
            id: "clt-005",
            name: "Casual Linen Shirt",
            price: 79.99,
            originalPrice: 99.99,
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop",
            category: "clothing",
            tags: ["casual", "summer", "comfortable"],
            colors: ["white", "blue", "beige"],
            sizes: ["S", "M", "L", "XL"],
            rating: 4.6,
            reviews: 78
        },
        {
            id: "clt-006",
            name: "Premium Hoodie",
            price: 69.99,
            originalPrice: 89.99,
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
            category: "clothing",
            tags: ["casual", "comfortable", "trending"],
            colors: ["black", "gray", "navy"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            rating: 4.8,
            reviews: 156
        },
        
        // ==================== WATCH ITEMS ====================
        {
            id: "wch-001",
            name: "Luxury Chronograph",
            price: 299.99,
            originalPrice: 399.99,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
            category: "watches",
            tags: ["luxury", "formal", "bestseller"],
            colors: ["silver", "gold", "rose-gold"],
            rating: 4.9,
            reviews: 312
        },
        {
            id: "wch-002",
            name: "Classic Minimalist",
            price: 199.99,
            originalPrice: 249.99,
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop",
            category: "watches",
            tags: ["minimalist", "elegant", "new"],
            colors: ["silver", "black"],
            rating: 4.7,
            reviews: 189
        },
        {
            id: "wch-003",
            name: "Sport Diver Watch",
            price: 249.99,
            originalPrice: 299.99,
            image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400&h=500&fit=crop",
            category: "watches",
            tags: ["sport", "diver", "waterproof"],
            colors: ["black", "blue", "orange"],
            rating: 4.8,
            reviews: 267
        }
    ]
};

// ============================================
// HOW TO ADD NEW PRODUCTS
// ============================================

/*
STEP 1: Add New Category (if needed)
{
    id: "your-category-id",
    name: "Category Name",
    icon: "🎯",
    image: "image-url",
    description: "Category description",
    badge: "Optional Badge",
    productCount: 0
}

STEP 2: Add New Product
{
    id: "unique-id",
    name: "Product Name",
    price: 99.99,
    originalPrice: 129.99,
    image: "image-url",
    category: "category-id",
    tags: ["tag1", "tag2"],
    colors: ["color1", "color2"],
    sizes: ["S", "M", "L"],
    rating: 4.5,
    reviews: 100
}

STEP 3: That's it! The site automatically updates!
*/