# 🌍 Wanderlust

A full-stack vacation rental web application inspired by Airbnb, built using Node.js, Express, MongoDB, and EJS. Features MVC architecture, user authentication, authorization middleware, cloud image uploads, interactive free maps via Leaflet.js & OpenStreetMap, and a review/rating system.

> **Repository:** [github.com/karu345/Wanderlust](https://github.com/karu345/Wanderlust)  
> **Live Demo:** [major-project-wanderlust-owxg.onrender.com](https://major-project-wanderlust-owxg.onrender.com/listings)

---

## ✨ Key Features

- **MVC Architecture:** Clean separation of concerns across `models/`, `views/`, `controllers/`, and `routes/`.
- **Property Listings (CRUD):** Create, browse, view details, edit, and delete rental listings with rich descriptions, pricing, and locations.
- **Interactive Maps (No API Key Required):** Displays listing locations visually using **Leaflet.js**, **OpenStreetMap** tiles, and free geocoding via the **Nominatim API** (`public/js/map.js`).
- **Authentication & Authorization:** Secure user signup and login flows with custom middleware (`middleware.js`) to ensure only listing owners can edit/delete their listings and only authors can delete their reviews.
- **Cloud Image Uploads:** Integrated Cloudinary storage setup (`cloudConfig.js`) for handling and serving property images.
- **Reviews & Star Ratings:** Authenticated users can post reviews with styled star ratings (`public/css/rating.css`).
- **Validation & Error Handling:** Dedicated schema validation (`schema.js`), async error wrapper (`utils/wrapAsync.js`), custom error class (`utils/ExpressError.js`), and flash notifications (`views/includes/flash.ejs`).
- **Database Seeding:** Included `init/` scripts (`data.js`, `index.js`) for populating sample listings quickly.

---

## 🛠️ Tech Stack

- **Frontend:** EJS (with Layouts & Partials), HTML5, CSS3, Bootstrap 5, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas & Mongoose
- **Media:** Cloudinary (`cloudConfig.js`)
- **Maps & Geocoding:** Leaflet.js, OpenStreetMap, Nominatim (`public/js/map.js`)

---

## 📁 Project Structure

```text
Wanderlust/
├── controllers/           # Business logic for listings, reviews, and users
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
├── init/                  # Sample data and database seeding script
│   ├── data.js
│   └── index.js
├── models/                # Mongoose schemas (Listing, Review, User)
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── public/                # Static assets
│   ├── css/
│   │   ├── rating.css
│   │   └── style.css
│   └── js/
│       └── map.js
├── routes/                # Express route definitions
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── utils/                 # Error handling helpers
│   ├── ExpressError.js
│   └── wrapAsync.js
├── views/                 # EJS templates
│   ├── includes/          # Reusable navbar, footer, and flash messages
│   ├── layouts/           # Shared boilerplate layout (includes Leaflet CDN)
│   ├── listings/          # Index, show, new, and edit pages
│   ├── users/             # Login and signup pages
│   └── error.ejs
├── app.js                 # Main server entry point
├── cloudConfig.js         # Cloudinary storage configuration
├── middleware.js          # Auth & validation middleware
├── schema.js              # Request data validation schema
├── package.json
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account credentials

### Local Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/karu345/Wanderlust.git](https://github.com/karu345/Wanderlust.git)
   cd Wanderlust
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add your configuration variables:
   ```env
   ATLAS_URL=your_mongodb_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ```
   *(Maps run on Leaflet.js + OpenStreetMap + Nominatim, so no map API key or payment method is needed.)*

4. **Seed sample data (optional)**
   ```bash
   node init/index.js
   ```

5. **Run the server**
   ```bash
   node app.js
   ```
   Visit `http://localhost:8080` in your browser.

---

## 🔮 Future Enhancements

- Date-range booking calendar and checkout flow
- Category, price-range, and location search filters
- User wishlist / saved stays

---

## 👩‍💻 Author

**Karuna Singh**  
- GitHub: [@karu345](https://github.com/karu345)