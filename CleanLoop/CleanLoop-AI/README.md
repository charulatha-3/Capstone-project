# CleanLoop AI — Community Garbage Reporting System

A student MERN-stack project for reporting garbage in a neighbourhood and tracking its collection status.

## Assignment scope followed

Each report stores exactly these required details:

| Field | Type / rule |
|---|---|
| Area | Required text |
| Landmark | Required text |
| Description | Required text, minimum 10 characters |
| Waste Type | Household / Plastic / Construction / Other |
| Status | Reported / In Progress / Collected; defaults to Reported |
| Reported By | User reference set by the server from the logged-in account |
| Date | Set automatically by the server |

Locations are entered as text. This project intentionally does **not** require maps, GPS, photo uploads, email/SMS alerts, or external chart libraries.

## Features

- Citizen registration and login using JWT authentication.
- Passwords hashed with bcrypt.
- Citizen dashboard and personal report list.
- Create a garbage report with required-field and minimum-description validation.
- Automatic report ID, logged-in user reference, date, and default status.
- Admin dashboard with total, reported, in-progress, and collected counts.
- Admin can view all reports and update status to Reported, In Progress, or Collected.
- Protected API routes and server-side role checks.
- Search by report ID, area, landmark, or description; filter by status and waste type.
- MongoDB persistence through Mongoose.

## Technology

- Frontend: React, TypeScript, Vite, React Router, CSS/Tailwind setup.
- Backend: Node.js, Express.js.
- Database: MongoDB Atlas or local MongoDB, Mongoose.
- Authentication: JWT and bcryptjs.
- API validation: Zod.
- API testing: Postman.
- Code editor and version control: VS Code and Git/GitHub.

## Requirements

- Node.js 20 or later (Node.js 22 LTS is recommended).
- npm.
- MongoDB Atlas account or local MongoDB service.
- Postman (for API testing).

## Setup and run locally

1. Extract the ZIP and open the `CleanLoop-AI` folder in VS Code.
2. Open a terminal in the project root.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create `server/.env` by copying `server/.env.example`.
5. In `server/.env`, replace `MONGODB_URI` with your MongoDB Atlas connection string. Replace `USERNAME`, `PASSWORD`, and `YOUR-CLUSTER`; URL-encode special characters in the database password.
6. Replace `JWT_SECRET` with a long random secret. Do not share it or upload `.env`.
7. Start the application:

   ```bash
   npm run dev
   ```

8. Open the Vite URL shown in the terminal, normally `http://localhost:5173`. The API runs at `http://localhost:5000`.
9. Check the backend at `http://localhost:5000/api/health`.

### Create the demo User and Admin logins

In a second terminal, from the project root, run:

```bash
npm run seed
```

The script creates or updates two local demonstration accounts:

| Role | Email | Password |
|---|---|---|
| User / Citizen | `citizen@cleanloop.local` | `Citizen@123` |
| Admin | `admin@cleanloop.local` | `Admin@12345` |

These are **local demonstration credentials only**. Change them in `server/.env` before running the seed script if needed. Do not use these passwords in a public deployment. Public registration always creates a Citizen; users cannot choose Admin from the registration form.

## Environment variables

| Variable | Purpose |
|---|---|
| `PORT` | Express server port |
| `NODE_ENV` | Runtime environment |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `JWT_EXPIRES_IN` | Token expiry, e.g. `1d` |
| `CLIENT_ORIGIN` | Allowed frontend origin for CORS |
| `DEMO_USER_EMAIL` / `DEMO_USER_PASSWORD` | Optional seed Citizen credentials |
| `DEMO_ADMIN_EMAIL` / `DEMO_ADMIN_PASSWORD` | Optional seed Admin credentials |
| `VITE_API_URL` | Frontend API base URL |

Never upload `.env`, database credentials, or real passwords. The repository includes `.env.example` files with placeholder values only.

## Main API endpoints

All report endpoints require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API health check |
| POST | `/api/auth/register` | Public | Register a Citizen |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Logged in | Current user |
| POST | `/api/reports` | Citizen/Admin | Create report; owner/status/date are server-set |
| GET | `/api/reports` | Logged in | Citizen's own reports or all reports for Admin |
| GET | `/api/reports/admin/summary` | Admin | Admin dashboard totals |
| GET | `/api/reports/:id` | Owner/Admin | View one report |
| PATCH | `/api/reports/:id/status` | Admin | Update collection status |

### Example create-report request

```json
{
  "area": "Anna Nagar",
  "landmark": "Near the public library",
  "description": "Garbage has accumulated beside the roadside bin.",
  "wasteType": "Household"
}
```

The API ignores client attempts to set `reportedBy`, `date`, or initial `status`; those values are assigned by the backend.

## Postman testing checklist

1. Register or log in as the Citizen and copy the returned JWT.
2. Add `Authorization: Bearer YOUR_TOKEN` to report requests.
3. Submit a valid report and confirm status is `Reported`.
4. Submit a description shorter than 10 characters and confirm validation fails.
5. As the Citizen, request `/api/reports` and confirm only that user's reports are returned.
6. Log in as Admin and request `/api/reports`; confirm all reports are returned.
7. As Admin, update a report status using `PATCH /api/reports/REPORT_ID/status` with `{"status":"In Progress"}`.
8. Try the same status update as Citizen and confirm the API returns `403 Forbidden`.
9. Confirm the Admin summary endpoint returns the report totals.

## AI-assisted development record

The assignment asks for at least three AI prompts and a short note on what was changed or corrected. Add the actual prompts you used and verify them before submission. Suggested prompt log format:

1. **Prompt:** "Review my Mongoose report schema against the assignment fields and identify mismatches."  
   **Change/correction:** Reduced waste types to the four specified values; added required landmark; ensured the user and date are server-assigned.
2. **Prompt:** "Check my Express report routes for authentication, role checks, validation, and status update access."  
   **Change/correction:** Added Zod validation; limited report visibility to owner/Admin; restricted status updates to Admin.
3. **Prompt:** "Review my React report form against the assignment and remove unrequired integrations."  
   **Change/correction:** Removed GPS, map, and image URL inputs; retained only the four required report fields and description length validation.

Replace these suggested prompts with the exact prompts and changes from your own development process if they differ.

## Screenshots to capture for submission

Capture 4–6 real screenshots from your running application:

1. Login page.
2. Citizen report form showing Area, Landmark, Description, and Waste Type.
3. Citizen "My Reports" page.
4. Report details showing Reported By, Date, and Status.
5. Admin dashboard.
6. Admin report details with the status selector.

Do not submit mock screenshots as proof of a running application.

## GitHub submission

Push the project folder containing both `client/` and `server/` to one GitHub repository. Include this README and both `.env.example` files. Do **not** upload `.env`, `node_modules/`, or build output.

## Deployment / local demo

Deploy only after configuring a production MongoDB database, a strong unique `JWT_SECRET`, the correct frontend origin, and environment variables in the hosting provider. If deployment is not possible, run the app locally and submit a short screen recording as permitted by the assignment.

## Responsible AI and limitations

AI tools may assist with code review, debugging, test planning, and documentation. Verify generated code, test authorization and validation yourself, and never paste private credentials into an AI tool. This project does not claim that AI independently detects garbage; reports are entered by users and reviewed by an administrator.
