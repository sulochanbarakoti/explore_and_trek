# Explore & Trek in Nepal

A React and Vite travel site for browsing Nepal trips and sending trip requests.
The `/dashboard` page provides booking status, search, and summary counts.

## Run locally

```sh
npm install
npm run dev
```

Without Firebase configuration, the site runs in demo mode. The dashboard uses
sample bookings and trip requests are stored only in this browser's local
storage. This mode is useful for previewing the interface, not for receiving
real customer requests.

## Configure Firebase (Spark plan)

The app uses Firebase Authentication and Cloud Firestore. Create a Firebase
project, add a Web app, and enable Email/Password under **Authentication →
Sign-in method**. Create a Firestore database and publish the rules in
[`firestore.rules`](./firestore.rules).

Copy [`.env.example`](./.env.example) to `.env.local` and fill in the Web app
configuration values from **Project settings → Your apps**. Restart the Vite
server after changing environment values.

To enable dashboard access:

1. Create an admin account in **Authentication → Users**.
2. Copy that user's UID.
3. In Firestore, create a document in the `admins` collection with the UID as
   its document ID (for example, `admins/your-user-uid`). Add a string field
   `role` with the value `admin`.
4. Open `/dashboard` and sign in with that account.

The published Firestore rules allow anyone to submit a validated booking
request, but only users with an `admins/{uid}` document can view or update
bookings. Do not loosen these rules to make the dashboard public. Firebase web
configuration is client-side; Firestore rules and admin access control are what
protect the data. The Spark plan has usage limits, so check Firebase's current
quotas for your project.

## Available scripts

- `npm run dev` — start Vite in development mode
- `npm run build` — create a production build in `dist`
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint
