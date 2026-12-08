# Rebuilders International: server

Node + Express + MongoDB (Mongoose) + Cloudinary. Built to match the React front end: every list, setting and banner the dashboard edits has an endpoint, and responses use the same shapes (`id`, `title`, `image`...) the front end already uses.

## Start in 4 steps

1. `npm install`
2. Open `.env` and replace the dummy values (see the table below).
3. `npm run dev` (or `npm start` in production)
4. Open `http://localhost:5000/api/health`

On the first start with an empty database the server creates the admin account from `ADMIN_EMAIL` / `ADMIN_PASSWORD` and fills the database with the sample content the front end ships with (turn that off with `AUTO_SEED=false`).

## The keys you need to add (`.env`)

| Key | What it is |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string (or a local one) |
| `JWT_SECRET` | Long random string. Generate: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | From the Cloudinary dashboard. Until set, image uploads return a clear "not configured" message; everything else works |
| `CLIENT_URL` | Front end address(es), comma separated, e.g. `https://rebuilders.co.ke,http://localhost:5173` |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | The dashboard login. Change the password after the first login |
| `COOKIE_SAMESITE` | `lax` normally. Use `none` (HTTPS only) if the front end and API are on different sites |

## Endpoints

Base path `/api`. Protected routes need `Authorization: Bearer <token>` (the login response returns the token; an httpOnly cookie is also set). "Admin" means a user with role `admin`.

**Auth**
- `POST /auth/register` `{name,email,password}` creates a member
- `POST /auth/login` `{email,password}` returns `{user, token}`
- `POST /auth/logout`, `GET /auth/me`, `PUT /auth/password` `{currentPassword,newPassword}`

**Public site**
- `GET /content` everything the site shows in one call: `programs, consultations, counseling, books, posts, testimonials, banners` (live banner only) and `settings{site,calendly,socials,payment,counseling}`. Same shape as the front end's `ContentContext`.
- `GET /settings`, `GET /banners/active`
- `POST /messages` `{name,email,subject,message}` the Contact form (rate limited, honeypot field `website`)

**Content lists** (`programs`, `consultations`, `counseling`, `books`, `posts`, `testimonials`)
- `GET /<list>` and `GET /<list>/:id` public
- `POST /<list>`, `PUT /<list>/:id`, `DELETE /<list>/:id` admin

Fields match `src/pages/dashboard/resources.js`. For `image` you can send a data URL (exactly what the dashboard's image field produces: it is uploaded to Cloudinary and replaced with the hosted URL), a normal `https://` URL, or `""` to clear it. Replaced or deleted images are removed from Cloudinary. Post `date` and `readTime` are filled in automatically.

**Admin only**
- `GET /banners`, `POST /banners` `{title, href, image}`, `PUT /banners/:id`, `PATCH /banners/:id/toggle`, `DELETE /banners/:id`. Banner images are checked on the server: 6:1 shape, at least 900px wide, max 2MB, PNG/JPG/WebP. Only one banner is live at a time.
- `PUT /settings/:section` where section is `site`, `calendly`, `socials`, `payment` or `counseling`; the body is that section's value
- `GET /messages`, `PATCH /messages/:id/read`, `DELETE /messages/:id`
- `GET /admin/stats`, `POST /admin/reset-sample` `{"confirm":true}`
- `POST /uploads` multipart field `file`, returns a hosted image URL

## Connecting the front end

The front end has two marked places:
- `src/context/AuthContext.jsx`: replace the `TODO(backend)` bodies with calls to `/auth/login`, `/auth/register`, `/auth/logout`. Keep the returned `token` and send it as a Bearer header.
- `src/context/ContentContext.jsx`: load `GET /content` once on start. Make `addItem`, `updateItem`, `removeItem`, `updateSettings`, `toggleBanner` call the matching endpoints and then update state with the response. Hooks and components stay unchanged. Add `VITE_API_URL` to the front end `.env`.

## Scripts

- `npm run seed` fill an empty database with sample content
- `npm run seed:reset` replace all content with the sample content
- `npm run create-admin -- "Name" email password` create or promote an admin

## Notes

- Security: helmet, CORS limited to `CLIENT_URL`, rate limits (stricter on login and contact), bcrypt password hashes, whitelisted fields on every write, admin-only writes.
- Files uploaded through `POST /uploads` are not tracked, so they are not deleted automatically. Images attached to programs, books, posts and banners are.
- Deploying (cPanel Node app, Render, Railway): set the same variables in the host's environment settings instead of the `.env` file.
