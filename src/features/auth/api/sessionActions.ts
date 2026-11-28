import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { authentication } from '@/shared/api';

export async function signInWithGoogle() {
  await signInWithPopup(authentication(), new GoogleAuthProvider());
}

export async function signOutOfAccount() {
  await signOut(authentication());
}
