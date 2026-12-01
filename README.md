# X.L.N.C Gadgets storefront

A responsive front-end ecommerce prototype for X.L.N.C Gadgets, using the supplied logo, a white-led visual system, DM Sans and Manrope typography, and a blue accent drawn from the logo.

## Included interactions
- Product collection with category filters, sorting, product detail views, and add-to-bag actions.
- Shopping bag with quantity changes and removal.
- Demo account creation and sign-in.
- Customer profile, purchase history, and illustrative order tracking.
- Checkout form that creates a demo order without collecting payment.
- Responsive desktop and mobile layouts.

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server. Product photography is loaded from Unsplash and Google Fonts are loaded from Google Fonts, so those assets require an internet connection. The supplied logo is included locally in `assets/`.

## Important production notes
This is a front-end demonstration. Account data, cart data and orders are stored in the current browser's localStorage. This is not secure authentication, not shared across devices, and not a production order database. Before accepting real customer accounts or orders, connect a backend such as Supabase or a custom API, use server-side password authentication, database row-level security, validated order creation, inventory management, and admin order status controls. Do not store raw passwords in localStorage. Real payment integration is intentionally absent. The checkout only creates a clearly labelled demo order.

The product names, prices, ratings, descriptions and specs are sample catalogue content. Replace them with verified stock, pricing, warranty, delivery, and product information before launch. Images are illustrative product photography and may not depict the exact supplied model. Confirm image licensing and product-image accuracy before commercial use.

## Design references studied
- Apple Store: restrained product storytelling, whitespace, large imagery and clear configuration cues.
- Best Buy: category navigation, product discovery and visible customer support patterns.
- Amazon: practical product information, ratings, and clear add-to-cart affordances.
- Baymard Institute electronics UX research: scannable specifications, comparison support, complete product imagery, transparent checkout, and usable account/order self-service.

This project borrows general usability patterns, not another retailer's brand identity or proprietary page designs.


## Store administration
Open `admin.html` to manage the product catalogue. Add products, upload product images, assign a department, set prices and stock, enter technical specifications, edit or remove listings. The storefront reads the catalogue from the same browser's local storage. For reliable testing, serve this folder from a local web server rather than opening the HTML files directly.

**Important:** this is a browser-based demonstration. The admin page is not protected by real authentication, and catalogue data is stored only in that browser. Do not use it for a public live store or confidential business data until a secure backend, admin authentication, database and image storage have been connected.
