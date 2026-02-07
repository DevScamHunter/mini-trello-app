import fs from 'fs';
import admin from 'firebase-admin';
import { env } from './env';

export function initFirebase(): void {
  if (admin.apps.length > 0) return;

  if (!fs.existsSync(env.FIREBASE_SERVICE_ACCOUNT_PATH)) {
    throw new Error(`Firebase service account not found: ${env.FIREBASE_SERVICE_ACCOUNT_PATH}`);
  }

  const raw = fs.readFileSync(env.FIREBASE_SERVICE_ACCOUNT_PATH, 'utf8');
  const serviceAccount = JSON.parse(raw);

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });

  admin.firestore().settings({
    ignoreUndefinedProperties: true,
  });
}

export function getFirestore() {
  return admin.firestore();
}
