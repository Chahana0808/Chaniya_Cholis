# Anaya Cholis — Boutique Showcase Website

A full-stack catalogue site for a Chaniya Choli boutique: a public site for
browsing/filtering products, and a hidden `/manage` page (password-protected)
for adding, editing, and marking products as booked/sold.

```
chaniya-choli-website/
├── backend/    Node.js + Express API, MongoDB (Mongoose), Cloudinary uploads
└── frontend/   React (Vite) + Tailwind + React Router + Framer Motion
```

---

## 0. What you need installed on your computer

You only need to install these **once**, not per-project:

1. **Node.js** (which includes `npm`) — version 18 or newer.
   Download from https://nodejs.org (choose the "LTS" version).
   Check it worked by running in a terminal:
   ```
   node --version
   npm --version
   ```
2. A code editor — **VS Code** (https://code.visualstudio.com) is a good free choice.
3. A **MongoDB Atlas** account (free tier is enough) — https://www.mongodb.com/cloud/atlas/register
4. A **Cloudinary** account (free tier is enough) — https://cloudinary.com/users/register/free

You do **not** need to install React, Express, Tailwind, etc. globally — they're
just listed in each project's `package.json` and get installed locally into
that project's own `node_modules` folder when you run `npm install`. That's
the "install any project" step people usually mean when they say this for React.

---

## 1. Set up MongoDB Atlas

1. Create a free cluster (the M0 free tier).
2. Under **Database Access**, create a database user with a username/password.
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) —
   fine for a small personal project; you can tighten this later.
4. Click **Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   Replace `<username>`/`<password>` with the ones you created, and add a
   database name before the `?`, e.g. `.../chaniya-cholis?retryWrites=...`

## 2. Set up Cloudinary

1. After signing up, your **Dashboard** page shows: Cloud Name, API Key, API Secret.
   You'll paste these into the backend `.env` file below.

## 3. Backend setup (run this first)

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:
- `MONGODB_URI` — your Atlas connection string from step 1
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — from step 2
- `MANAGE_PASSWORD` — choose a password for accessing `/manage` (not one you reuse elsewhere)
- `PUBLIC_SITE_PASSWORD` — choose a separate shared access code for the public catalogue if you want the site to stay private
- `JWT_SECRET` — any long random string (e.g. generate one at https://generate-secret.vercel.app/32)
- `CLIENT_ORIGIN` — leave as `http://localhost:5173` for now

Then run:
```bash
npm run dev
```
You should see `MongoDB connected` and `Server running on port 5000` in the
terminal. Visit http://localhost:5000/api/health in your browser — you should
see `{"status":"ok"}`.

## 4. Frontend setup

Open a **new** terminal (keep the backend running in the first one):

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Visit the URL it prints (usually http://localhost:5173). You should see the
site with an empty product grid — that's expected until you add products.

## 5. Add your first product

1. Go to http://localhost:5173/manage
2. Enter the `MANAGE_PASSWORD` you set in the backend `.env`
3. Click **+ Add product**, fill in the details, choose images, and save.
4. Go back to the home page — your product should now appear (and be filterable).

## 6. Before going live — a few things to personalize

- `frontend/src/components/WhatsAppButton.jsx` and
  `frontend/src/pages/Contact.jsx` — replace the placeholder WhatsApp
  number, email, and Instagram handle with your real ones.
- `frontend/index.html` — update the page `<title>` and description if you
  want a different business name than "Anaya Cholis".

---

## 7. Deploying to production

### Backend → Render
1. Push this project to a GitHub repository.
2. On https://render.com, create a **New Web Service**, connect your repo,
   set the **root directory** to `backend`.
3. Build command: `npm install` — Start command: `npm start`
4. Add all the same environment variables from your `backend/.env` in
   Render's dashboard (Environment tab). Set `CLIENT_ORIGIN` to your future
   Vercel URL (you can update this after step 8). Set `PUBLIC_SITE_PASSWORD`
   if you want visitors to enter a shared access code before they can browse
   the catalogue.

### Frontend → Vercel
1. On https://vercel.com, import the same GitHub repo, set the **root
   directory** to `frontend`.
2. Framework preset: Vite.
3. Add environment variable `VITE_API_URL` = your Render backend URL + `/api`
   (e.g. `https://your-app.onrender.com/api`).
4. Deploy. Once you have the Vercel URL, go back to Render and update
   `CLIENT_ORIGIN` to that URL, then redeploy the backend.

---

## Notes on how things work

- **Filtering** happens entirely through query params on `GET /api/products`
  (e.g. `?color=Pink&minPrice=1500`) — the frontend just refetches when a
  filter changes, no page reload.
- **Products are never truly deleted** by normal use — marking something
  "Sold" just hides it from the public listing while keeping it in the
  database. The `/manage` dashboard still shows sold items so you have a
  full record.
- **Only image URLs live in MongoDB** — actual image files are stored and
  served by Cloudinary, which also handles compression/optimization.
- **`/manage` protection** is a single shared password, not a user-accounts
  system — appropriate since only you will ever log in.
- **Public site privacy** can be switched on with `PUBLIC_SITE_PASSWORD`.
   When set, the catalogue requires a shared access code before products load.

# Project Mission
Build a boutique showcase platform where customers can browse Chaniya Choli products, while the owner can privately manage inventory, images, and availability status.

Primary User Flows
1. Public shopper flow
2. Open home page, browse products, use filters, open product details.
3. Public list hides sold items by default.
4. Owner/manage flow
5. Open /manage and submit shared password.
6. Receive token, enter dashboard, add/edit/delete products, mark status (available/booked/sold).

Frontend Structure

1. App routes and page wiring are in App.jsx:1.
2. Auth state provider (token in sessionStorage) is in ManageAuthContext.jsx:1.
3. Route guard for manage dashboard is in ProtectedRoute.jsx:1.
4. Manage login screen is in ManageLogin.jsx:1.
5. Product API client calls are in products.js:1.
6. Manage login API call is in manageAuth.js:1.

Backend Structure

1. Server bootstrapping, CORS, routes, health endpoint are in server.js:1.
2. DB connection is in db.js:1.
3. Product route definitions are in products.js:1.
4. Manage login route is in manage.js:1.
5. Auth middleware (password check + JWT verify) is in auth.js:1.
6. Product business logic is in productController.js:1.
7. Cloudinary setup is in cloudinary.js:1.

Data Model

1. Product schema is defined in Product.js:1.
2. Core fields: itemCode, title, description, price, color, style, fabric, status, images.
3. Status enum drives visibility: available, booked, sold.
4. Sold is hidden from public listing unless manage requests availability=all.

API Surface (What the system exposes)

1.    Public
2.    GET /api/health
3.    GET /api/products
4.    GET /api/products/filters
5.    GET /api/products/:id
6.    Protected (Bearer token required)
7.    POST /api/manage/login
8.    POST /api/products
9.    PUT /api/products/:id
10.   DELETE /api/products/:id

Operational Intent

1. MongoDB stores product records and image URLs.
2. Cloudinary stores actual image files.
3. Frontend talks only to backend API.
4. Backend enforces simple single-owner auth (shared password + JWT), not full user accounts.

What You Are Trying To Achieve (In one line)
Create a lightweight, production-deployable mini-CMS for a boutique: elegant customer catalog on the front, simple owner inventory control on the back.