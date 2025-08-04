import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from './firebase';

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, provider);
  const token = await result.user.getIdToken();
  return {
    token,
    user: {
      name: result.user.displayName!,
      email: result.user.email!,
      uid: result.user.uid,
      picture: result.user.photoURL || '',
    },
  };
}
