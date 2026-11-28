# MZNM Studio 2.0

A Russian-language movie and TV catalog built with React, TypeScript, Redux, and Firebase Authentication and Realtime Database.

## Local development

Use Node.js 24.12 or later. Install dependencies with `npm ci`, start the dev server with `npm start`, and use `npm run build` to type-check and build into `build/`.

Create `.env.local` with the Firebase Web App configuration. The app reads `REACT_APP_API_KEY`, `REACT_APP_AUTH_DOMAIN`, `REACT_APP_DB_URL`, `REACT_APP_PROJECT_ID`, `REACT_APP_STORAGE_BUCKET`, `REACT_APP_MESSAGING_SENDER_ID`, and `REACT_APP_ID`. Enable Google sign-in in Firebase Authentication.

## Verification

Run `npm test` to verify the migration against fixture data. With the Firebase CLI and Java installed, use the Realtime Database emulator to also verify moderation permissions and concurrent show creation:

```sh
firebase emulators:exec --only database --project demo-mznm-review "npm test"
```

## Firebase rollout

The app and `database.rules.json` use the Firebase Auth custom claim `admin: true` for catalog and moderation access. Set the claim on the existing administrator accounts with the Firebase Admin SDK, preserving any existing claims. Admins can sign out and back in to refresh their ID tokens.

For an existing database, pause writes during rollout and export a backup. Export `/mznm/content` as `catalog-export.json` and generate a multi-location update:

```sh
node scripts/migrate-pending-comments.mjs catalog-export.json > pending-updates.json
firebase database:update / pending-updates.json --project PROJECT_ID
```

The update leaves published comments in place and moves unpublished comments to the protected moderation queue. It removes the placeholder comments created by older add forms. Keep the export and update files private because they contain unpublished comment text.

Verify the migration before restoring public traffic. Deploy Hosting and the Realtime Database rules together with `firebase deploy --only hosting,database --project PROJECT_ID` after building with the target project's configuration. Review the rules alongside any existing rules for other apps that share the same database.
