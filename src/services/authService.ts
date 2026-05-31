
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, COLLECTIONS } from './firebase';
import type { AppUser, UserRole } from '../shared/types';

export async function registerUser(
  nombre: string,
  email: string,
  password: string,
  role: UserRole
): Promise<AppUser> {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: nombre });

  const perfil: AppUser = {
    uid: cred.user.uid,
    nombre,
    email,
    role,
    creadoEn: Date.now(),
  };

  await setDoc(doc(db, COLLECTIONS.users, cred.user.uid), perfil);
  return perfil;
}

export async function loginUser(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(auth, email, password);
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

export async function fetchUserProfile(uid: string): Promise<AppUser | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.users, uid));
  return snap.exists() ? (snap.data() as AppUser) : null;
}
