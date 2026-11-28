import { onIdTokenChanged } from 'firebase/auth';
import { authentication } from '@/shared/api';
import type { SessionUser } from '../model/sessionSlice';

export function watchSession(onChange: (user: SessionUser | null) => void) {
  try {
    const auth = authentication();
    return onIdTokenChanged(auth, async (user) => {
      const token = await user?.getIdTokenResult().catch(() => undefined);
      if (auth.currentUser !== user) return;
      onChange(
        user
          ? {
              name: user.displayName || 'Пользователь Google',
              pic: user.photoURL,
              uid: user.uid,
              isAdmin: token?.claims.admin === true,
            }
          : null,
      );
    });
  } catch {
    onChange(null);
    return () => {};
  }
}
