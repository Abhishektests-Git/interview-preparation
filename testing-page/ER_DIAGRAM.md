# UrbanKart ER Diagram

Entity-relationship diagram for the UrbanKart testing page data model: users, categories, products, cart, wishlist, reviews, orders, order items and payments.

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ CART : has
    USERS ||--o{ WISHLIST : saves
    USERS ||--o{ REVIEWS : writes
    CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCTS ||--o{ CART : "added to"
    PRODUCTS ||--o{ WISHLIST : "saved in"
    PRODUCTS ||--o{ REVIEWS : receives
    PRODUCTS ||--o{ ORDER_ITEMS : "ordered as"
    ORDERS ||--|{ ORDER_ITEMS : contains
    ORDERS ||--o{ PAYMENTS : "paid via"

    USERS {
        int id PK
        string name
        string email
        string password_hash
        string phone
        string address
        datetime created_at
    }
    CATEGORIES {
        int id PK
        string name
        string slug
    }
    PRODUCTS {
        int id PK
        int category_id FK
        string name
        string brand
        decimal price
        decimal mrp
        float rating
        int reviews
        int stock
        string image_url
        string image_alt
        string description
    }
    CART {
        int id PK
        int user_id FK
        int product_id FK
        int quantity
        datetime added_at
    }
    WISHLIST {
        int id PK
        int user_id FK
        int product_id FK
        datetime added_at
    }
    REVIEWS {
        int id PK
        int user_id FK
        int product_id FK
        int rating
        string comment
        datetime created_at
    }
    ORDERS {
        int id PK
        int user_id FK
        decimal total_amount
        string status
        string shipping_address
        datetime created_at
    }
    ORDER_ITEMS {
        int id PK
        int order_id FK
        int product_id FK
        int quantity
        decimal unit_price
    }
    PAYMENTS {
        int id PK
        int order_id FK
        string method
        decimal amount
        string status
        string transaction_id
        datetime paid_at
    }
```

## Relationships

- A user places many orders, has many cart items, saves many wishlist items and writes many reviews.
- A category contains many products (Electronics, Fashion, Home, Books, Sports and Beauty, 50 products each).
- A product can appear in many cart items, wishlist items, reviews and order items.
- An order contains many order items and can have many payment attempts.
