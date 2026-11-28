import { useState } from 'react';
import { AppDialog, Icon } from '@/shared/ui';
import { signInWithGoogle } from '../api/sessionActions';

export function SignInButton({ header = false }: { header?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signIn() {
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      if (!(
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'auth/popup-closed-by-user'
      )) {
        setFailed(true);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        className={
          header
            ? 'action action--outline header-sign-in'
            : 'action action--outline'
        }
        type="button"
        onClick={signIn}
        disabled={busy}
        aria-label="Войти через Google"
        aria-busy={busy}
      >
        <Icon name="user" size={18} />
        <span>{busy ? 'Вход…' : header ? 'Войти' : 'Войти через Google'}</span>
      </button>
      <AppDialog
        open={failed}
        onClose={() => setFailed(false)}
        title="Не удалось войти"
      >
        <p>
          Проверьте подключение и разрешите всплывающие окна для входа через
          Google.
        </p>
      </AppDialog>
    </>
  );
}
