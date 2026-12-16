import {initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

const STATS_COLLECTION = 'stats';
const PROFILE_DOC_ID = 'profile';
const PROFILE_STATS_PATH = `${STATS_COLLECTION}/${PROFILE_DOC_ID}`;

export function subscribeProfileLikes(
  onCount: (likes: number) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  const ref = doc(db, STATS_COLLECTION, PROFILE_DOC_ID);
  return onSnapshot(
    ref,
    (snapshot) => {
      if (!snapshot.exists()) {
        onCount(0);
        return;
      }
      const data = snapshot.data();
      const value = typeof data?.likes === 'number' && data.likes >= 0 ? data.likes : 0;
      onCount(value);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, PROFILE_STATS_PATH);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    },
  );
}

export async function toggleGlobalProfileLike(currentlyLiked: boolean): Promise<number> {
  const ref = doc(db, STATS_COLLECTION, PROFILE_DOC_ID);
  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        if (currentlyLiked) return 0;
        tx.set(ref, {
          likes: 1,
          updatedAt: serverTimestamp(),
        });
        return 1;
      }
      const existingLikes = typeof snap.data()?.likes === 'number' ? snap.data().likes : 0;
      const nextLikes = currentlyLiked ? Math.max(0, existingLikes - 1) : existingLikes + 1;
      tx.update(ref, {
        likes: nextLikes,
        updatedAt: serverTimestamp(),
      });
      return nextLikes;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PROFILE_STATS_PATH);
  }
}
