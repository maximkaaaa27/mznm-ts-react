import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const config = {
  apiKey: import.meta.env.REACT_APP_API_KEY,
  authDomain: import.meta.env.REACT_APP_AUTH_DOMAIN,
  databaseURL: import.meta.env.REACT_APP_DB_URL,
  projectId: import.meta.env.REACT_APP_PROJECT_ID,
  storageBucket: import.meta.env.REACT_APP_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.REACT_APP_MESSAGING_SENDER_ID,
  appId: import.meta.env.REACT_APP_ID,
};

const app = initializeApp(config);

export function database() {
  if (!config.databaseURL && !config.projectId)
    throw new Error('Firebase database is not configured.');
  return getDatabase(app);
}

export function authentication() {
  if (!config.apiKey)
    throw new Error('Firebase Authentication is not configured.');
  return getAuth(app);
}
