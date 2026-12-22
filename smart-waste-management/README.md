# CleanLoop — Smart Waste Management System

A MERN-stack web application that lets citizens report garbage-filled areas and allows municipal administrators to track reports until collection is completed.

## Features

### Citizen
- Register, log in and log out securely.
- Submit a waste report with area, landmark, description and waste type.
- View only their own reports and current status.
- Edit or delete their own reports only while the status is **Reported**.

### Administrator
- View all reports submitted by citizens.
- Filter and search reports.
- Update status: Reported → In Progress → Collected.
- Delete reports.
- View total and per-status report counts.

## Technology
- React 18, Vite, React Router, Fetch API
- Node.js, Express.js
- MongoDB Atlas, Mongoose
- JWT authentication, bcrypt password hashing
- GitHub, Vercel (frontend), Render (backend)

## Folder structure
- `client/` — React frontend
- `server/` — Express REST API and Mongoose models

## Run locally

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
```
Fill in `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and `ADMIN_SETUP_KEY` in `server/.env`. Then:
```bash
npm run dev
```
The API runs at `http://localhost:5000`.

### 2. Frontend
In another terminal:
```bash
cd client
npm install
cp .env.example .env
```
Set `VITE_API_URL=http://localhost:5000/api`, then:
```bash
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Environment variables

### Server (`server/.env`)
| Variable | Purpose |
|---|---|
| `PORT` | Server port (Render provides this automatically) |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `CLIENT_URL` | Frontend URL allowed by CORS; comma-separate local and deployed URLs if needed |
| `ADMIN_SETUP_KEY` | Private one-time key for creating the first administrator |

### Client (`client/.env`)
| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend API base URL ending in `/api` |

Never commit real `.env` files, database credentials, JWT secrets or setup keys.

## Creating the first administrator
Public registration always creates a normal `user` account. It never accepts a role from the browser.

After deploying the backend and setting `ADMIN_SETUP_KEY` in the backend environment, send one POST request to:
`https://YOUR-BACKEND-URL/api/auth/setup-admin`

JSON body:
```json
{
  "name": "Municipal Admin",
  "email": "admin@example.com",
  "password": "ChangeThisPassword123",
  "setupKey": "YOUR_ADMIN_SETUP_KEY"
}
```
The endpoint stops working after an administrator has been created. Keep the setup key private. Change the sample password before using the live application.

## API endpoints

All report endpoints require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register citizen |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Logged-in | Get current user |
| POST | `/api/auth/setup-admin` | Setup key; one-time | Create first admin |
| POST | `/api/reports` | Logged-in | Create report |
| GET | `/api/reports/mine` | Logged-in user | List own reports |
| GET | `/api/reports` | Admin | List all reports |
| PUT | `/api/reports/:id` | Owner/admin | Edit report (citizen only while Reported) |
| PATCH | `/api/reports/:id/status` | Admin | Update status |
| DELETE | `/api/reports/:id` | Owner/admin | Delete report (citizen only while Reported) |

## Deployment

### MongoDB Atlas
1. Create a free cluster and database user.
2. Add the hosting provider's network access as allowed in Atlas (for a learning project, configure network access according to Atlas guidance).
3. Copy the connection string and set it as `MONGODB_URI` in Render. Replace the password placeholder and use database name `smart_waste_management`.

### Render backend
1. Push the repository to GitHub.
2. Create a new **Web Service** on Render and connect the repository.
3. Set **Root Directory** to `server`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and `ADMIN_SETUP_KEY` under Environment.
7. Deploy and verify the backend root URL returns a JSON success message.

### Vercel frontend
1. Import the same GitHub repository into Vercel.
2. Set **Root Directory** to `client`.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`.
5. Deploy. Add the final Vercel URL to the backend's `CLIENT_URL`, then redeploy/restart the backend if required.

## AI-assisted development record (sample — keep only what you actually used)
1. Prompt: “Create Mongoose schemas for a user and waste report with validation.”  
   Check: Reviewed required fields, enum values and default status against the project requirement.
2. Prompt: “Debug JWT authentication and role-based Express middleware.”  
   Check: Tested protected routes with a user token, admin token and no token.
3. Prompt: “Review the React forms and API calls for validation and error handling.”  
   Check: Tried empty fields, invalid passwords, duplicate email and API failure cases.

## Testing checklist
- [ ] Register a citizen account and log in.
- [ ] Create a report and confirm it appears under My Reports.
- [ ] Confirm a citizen cannot view another citizen's reports.
- [ ] Confirm a citizen cannot edit/delete a report after its status changes.
- [ ] Create the first admin using the one-time setup endpoint.
- [ ] Log in as admin; confirm all reports and counts appear.
- [ ] Filter reports and update status to In Progress and Collected.
- [ ] Confirm a normal user cannot access admin endpoints.
- [ ] Confirm refresh/navigation works on the deployed Vercel site.

## Screenshots for submission
Capture your own running application screenshots for Login, Report Garbage, My Reports and Admin Dashboard. Do not use mock screenshots as proof of a working deployment.
