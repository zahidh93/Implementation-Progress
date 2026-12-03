// ShopEase Sprint 03 / Final Delivery Seed Script
// Run in browser DevTools Console or include before app script to populate localStorage

const SHOPEASE_SEED_DATA = {
  "registeredUsers": [
    {
      "email": "customer@example.com",
      "pass": "password123",
      "role": "customer",
      "addresses": [
        {
          "street": "123 Main St",
          "city": "Waterloo",
          "postal": "N2L 3G1"
        },
        {
          "street": "456 University Ave",
          "city": "Kitchener",
          "postal": "N2G 2W6"
        }
      ],
      "cart": [
        {
          "productId": 2,
          "quantity": 2
        }
      ]
    },
    {
      "email": "customer2@example.com",
      "pass": "password123",
      "role": "customer",
      "addresses": [
        {
          "street": "75 University Ave W",
          "city": "Waterloo",
          "postal": "N2L 3G1"
        }
      ],
      "cart": []
    },
    {
      "email": "admin@shopease.com",
      "pass": "admin123",
      "role": "admin",
      "addresses": [
        {
          "street": "789 Campus Admin Blvd",
          "city": "Waterloo",
          "postal": "N2L 2R6"
        }
      ],
      "cart": []
    }
  ],
  "orders": [
    {
      "orderId": "ORD-100101",
      "email": "customer@example.com",
      "date": "12/2/2026, 10:15:00 AM",
      "isoDate": "2026-12-02",
      "items": [
        {
          "productId": 1,
          "quantity": 1
        }
      ],
      "total": 146.89,
      "status": "Processing",
      "refunded": false
    },
    {
      "orderId": "ORD-100102",
      "email": "customer2@example.com",
      "date": "12/2/2026, 11:30:00 AM",
      "isoDate": "2026-12-02",
      "items": [
        {
          "productId": 3,
          "quantity": 1
        },
        {
          "productId": 5,
          "quantity": 1
        }
      ],
      "total": 84.73,
      "status": "Shipped",
      "refunded": false
    },
    {
      "orderId": "ORD-100103",
      "email": "customer@example.com",
      "date": "12/1/2026, 2:45:00 PM",
      "isoDate": "2026-12-01",
      "items": [
        {
          "productId": 4,
          "quantity": 1
        }
      ],
      "total": 101.69,
      "status": "Delivered",
      "refunded": false
    },
    {
      "orderId": "ORD-100104",
      "email": "customer2@example.com",
      "date": "12/2/2026, 1:10:00 PM",
      "isoDate": "2026-12-02",
      "items": [
        {
          "productId": 2,
          "quantity": 2
        }
      ],
      "total": 56.48,
      "status": "Cancelled",
      "refunded": true
    }
  ],
  "products": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "category": "Electronics",
      "price": 129.99,
      "stock": 15,
      "hidden": false,
      "desc": "High-fidelity Bluetooth wireless headphones featuring active noise cancellation.",
      "img": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop"
    },
    {
      "id": 2,
      "name": "Classic T-Shirt",
      "category": "Clothing",
      "price": 24.99,
      "stock": 30,
      "hidden": false,
      "desc": "100% organic cotton breathable daily basic t-shirt.",
      "img": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop"
    },
    {
      "id": 3,
      "name": "Throw Pillow",
      "category": "Home & Kitchen",
      "price": 29.99,
      "stock": 4,
      "hidden": false,
      "desc": "Soft decorative velvet throw cushion pillow.",
      "img": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&auto=format&fit=crop"
    },
    {
      "id": 4,
      "name": "Algorithms Textbook",
      "category": "Books",
      "price": 89.99,
      "stock": 12,
      "hidden": false,
      "desc": "Modern introduction to algorithms and computational logic.",
      "img": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop"
    },
    {
      "id": 5,
      "name": "Cookware Pot",
      "category": "Home & Kitchen",
      "price": 44.99,
      "stock": 8,
      "hidden": false,
      "desc": "Stainless steel non-stick cooking pot with lid.",
      "img": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=500&auto=format&fit=crop"
    }
  ]
};

function seedShopEaseStorage() {
  localStorage.setItem('shopease_sprint03_state_v1', JSON.stringify(SHOPEASE_SEED_DATA));
  sessionStorage.removeItem('shopease_sprint03_session_email');
  console.log('ShopEase localStorage seeded with test accounts, products, and sample orders.');
}

if (typeof window !== 'undefined' && window.localStorage) {
  seedShopEaseStorage();
}
