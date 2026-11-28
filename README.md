# MZNM Studio 2.0

A Russian-language movie and TV catalog built with React, TypeScript, Redux, and Firebase Authentication and Realtime Database.

## Local development

Use Node.js 24.12 or later. Install dependencies with `npm ci`, start the dev server with `npm start`, and use `npm run build` to type-check and build into `build/`.

Create `.env.local` with the Firebase Web App configuration. The app reads `REACT_APP_API_KEY`, `REACT_APP_AUTH_DOMAIN`, `REACT_APP_DB_URL`, `REACT_APP_PROJECT_ID`, `REACT_APP_STORAGE_BUCKET`, `REACT_APP_MESSAGING_SENDER_ID`, and `REACT_APP_ID`. Enable Google sign-in in Firebase Authentication.

## Project structure

The frontend follows Feature-Sliced Design. The app layer configures routing, providers, and global styles. Pages compose reusable widgets, including the site navigation and catalog browser. Features own user actions such as signing in, searching, discussing media, and managing the catalog. Entities own the catalog and session models. Shared contains the Firebase connection, assets, route helpers, and UI primitives.

Cross-slice imports go through the target slice's public `index.ts` and point to a lower layer. Use relative imports within a slice and the `@/` alias when importing another slice.

## Verification

Run `npm test` to verify the import boundaries and test the comment migration against fixture data. With Java installed, use the project's Firebase CLI to also verify moderation permissions and concurrent show creation in the Realtime Database emulator:

```sh
npm run firebase -- emulators:exec --only database --project demo-mznm-review "npm test"
```

## Firebase deployment

After `npm ci`, sign in with `npm run firebase -- login` and set the target project's Firebase Web App configuration in `.env.local`. The default project is `mznm-ts` from `.firebaserc`.

| Command | What it deploys |
| --- | --- |
| `npm run deploy` | Builds the app and deploys Hosting and Realtime Database rules |
| `npm run deploy:hosting` | Builds the app and deploys Hosting |
| `npm run deploy:rules` | Deploys Realtime Database rules |

Pass `-- --project PROJECT_ID` to any deploy command to select another project. Hosting deploys run `npm run build` through the predeploy hook in `firebase.json`.

If Firebase reports `Failed to get details for project` and the underlying request returns HTTP 401, refresh the CLI login and check project access.

```sh
npm run firebase -- login --reauth
npm run firebase -- projects:list
```

Use the Google account that has access to the target project. Once the project appears in the list, retry the deploy.

## Firebase rollout

The app and `database.rules.json` use the Firebase Auth custom claim `admin: true` for catalog and moderation access. Set the claim on the existing administrator accounts with the Firebase Admin SDK, preserving any existing claims. Admins can sign out and back in to refresh their ID tokens.

For an existing database, pause writes during rollout and export a backup. Export `/mznm/content` as `catalog-export.json` and generate a multi-location update:

```sh
node scripts/migrate-pending-comments.mjs catalog-export.json > pending-updates.json
npm run firebase -- database:update / pending-updates.json --project PROJECT_ID
```

The update leaves published comments in place and moves unpublished comments to the protected moderation queue. It removes the placeholder comments created by older add forms. Keep the export and update files private because they contain unpublished comment text.

Verify the migration before restoring public traffic. Deploy Hosting and the Realtime Database rules together with `npm run deploy -- --project PROJECT_ID`. Review the rules alongside any existing rules for other apps that share the same database.
