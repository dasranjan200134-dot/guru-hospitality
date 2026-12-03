# Guru Hospitality WordPress & WooCommerce Plugin

This directory contains `guru-hospitality-app.php`, which embeds the Guru Hospitality React portal inside any WordPress page and connects directly to WordPress REST endpoints and WooCommerce Store API (`wc/store/v1`).

## Quick Installation Steps

1. Build the React frontend from the project root:
   ```bash
   npm run build
   ```
2. Copy the generated `dist/` folder into this plugin folder so the structure looks like:
   ```
   guru-hospitality-app/
   ├── guru-hospitality-app.php
   └── dist/
       ├── .vite/manifest.json
       ├── index.html
       └── assets/
   ```
3. Zip the `guru-hospitality-app/` folder (`guru-hospitality-app.zip`) and upload it in **WordPress Admin → Plugins → Add New → Upload Plugin**, then activate it.
4. Add the shortcode to any WordPress page (recommended: full-width / blank page template):
   ```
   [guru_hospitality_app]
   ```
   Optionally target a specific initial section/tab:
   ```
   [guru_hospitality_app route="product-offering"]
   ```

## Included WordPress & WooCommerce Features

- **Hash-based SPA Routing (`#/about`, `#/employers`, `#/product-offering`, etc.)**: Prevents conflicts with WordPress permalinks on refresh.
- **WordPress REST API Intake Endpoints (`/wp-json/guru-hospitality/v1/*`)**: Handles `employer-inquiry`, `candidate-apply`, `contact`, and `employee-support`, validates and sanitizes all payloads, saves entries to **WP Admin → Guru Submissions**, and emails the site administrator.
- **WooCommerce Store API v1 Integration (`/wp-json/wc/store/v1/*`)**: Automatically detects when WooCommerce is active, displays published WooCommerce packages on the **Product Offerings** page, and supports live Add to Cart, quantity adjustments, and Checkout links.
