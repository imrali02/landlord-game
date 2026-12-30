import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { Modal } from './components/Modal';

type Ask = (text: string, yes: string) => Promise<boolean>;
const Ctx = createContext<Ask>(async () => false);

/** In-app replacement for window.confirm(), which can't be styled. */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [question, setQuestion] = useState<{ text: string; yes: string } | null>(null);
  const resolve = useRef<(ok: boolean) => void>();

  const ask = useCallback<Ask>((text, yes) => {
    resolve.current?.(false);
    setQuestion({ text, yes });
    return new Promise((r) => (resolve.current = r));
  }, []);
  const answer = useCallback((ok: boolean) => {
    resolve.current?.(ok);
    resolve.current = undefined;
    setQuestion(null);
  }, []);
  const cancel = useCallback(() => answer(false), [answer]);

  return (
    <Ctx.Provider value={ask}>
      {children}
      {question && (
        <Modal onClose={cancel} label={question.text}>
          <p className="confirm-text">{question.text}</p>
          <div className="row end">
            <button className="btn" onClick={cancel} autoFocus>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={() => answer(true)}>
              {question.yes}
            </button>
          </div>
        </Modal>
      )}
    </Ctx.Provider>
  );
}

export const useConfirm = () => useContext(Ctx);
