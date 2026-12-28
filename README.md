# 🌍 Wanderlust

A full-stack vacation rental web application inspired by Airbnb, built using Node.js, Express, MongoDB, and EJS. Features MVC architecture, user authentication, authorization middleware, cloud image uploads, interactive maps, and a review/rating system.

> **Repository:** [github.com/karu345/Wanderlust](https://github.com/karu345/Wanderlust)  
> **Live Demo:** _[Add your deployed link here]_

---

## ✨ Key Features

- **MVC Architecture:** Clean separation of concerns across `models/`, `views/`, `controllers/`, and `routes/`[cite: 9].
- **Property Listings (CRUD):** Create, browse, view details, edit, and delete rental listings with rich descriptions, pricing, and locations.
- **Interactive Maps:** Displays listing locations visually on an interactive map (`public/js/map.js`)[cite: 9].
- **Authentication & Authorization:** Secure user signup and login flows with custom middleware (`middleware.js`) to ensure only listing owners can edit/delete their listings and only authors can delete their reviews[cite: 9].
- **Cloud Image Uploads:** Integrated cloud storage setup (`cloudConfig.js`) for handling and serving property images[cite: 9].
- **Reviews & Star Ratings:** Authenticated users can post reviews with styled star ratings (`public/css/rating.css`)[cite: 9].
- **Validation & Error Handling:** Dedicated schema validation (`schema.js`), async error wrapper (`utils/wrapAsync.js`), custom error class (`utils/ExpressError.js`), and flash notifications (`views/includes/flash.ejs`)[cite: 9].
- **Database Seeding:** Included `init/` scripts (`data.js`, `index.js`) for populating sample listings quickly[cite: 9].

---

## 🛠️ Tech Stack

- **Frontend:** EJS (with Layouts & Partials), HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB & Mongoose
- **Media & Maps:** Cloud Storage (`cloudConfig.js`) & Interactive Map Integration (`map.js`)[cite: 9]

---

## 📁 Project Structure

```text
Wanderlust-main/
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
│   ├── layouts/           # Shared boilerplate layout
│   ├── listings/          # Index, show, new, and edit pages
│   ├── users/             # Login and signup pages
│   └── error.ejs
├── app.js                 # Main server entry point
├── cloudConfig.js         # Cloud storage configuration
├── middleware.js          # Auth & validation middleware
├── schema.js              # Request data validation schema
├── package.json
└── .gitignore
```[cite: 9]

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or MongoDB Atlas)
- Cloud storage & map API credentials

### Local Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/karu345/Wanderlust.git](https://github.com/karu345/Wanderlust.git)
   cd Wanderlust

Install dependencies

Bash
npm install
Set up environment variables
Create a .env file in the root directory and add your configuration variables (match the exact names used in your app.js and cloudConfig.js):

Code snippet
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_map_api_token
Seed sample data (optional)

Bash
node init/index.js
```[cite: 9]

Run the server

Bash
node app.js
```[cite: 9]
Visit `http://localhost:8080` *(or your configured port)* in your browser.

🔮 Future Enhancements
Date-range booking calendar and checkout flow

Category, price-range, and location search filters

User wishlist / saved stays

👩‍💻 Author
Karuna Singh

GitHub: @karu345


Whenever you want to do the same for **SwasthCare** or **AdaptiveAIInterview**, just drop their zips here!
