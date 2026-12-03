import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { clearSession, getBrowserStorage, loadSession, saveSession, type LoadStatus, type StorageLike } from "../lib/storage";
import { deriveCompletion, sessionReducer, type SessionAction } from "./session";
import type { SessionData } from "../types";

type SessionContextValue = {
  data: SessionData;
  dispatch: (action: SessionAction) => void;
  /** How the session was loaded at start-up. */
  loadStatus: LoadStatus;
  /** False when the last write to the device failed. */
  saveOk: boolean;
  resetSession: () => void;
  dismissLoadNotice: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({
  children,
  storage: storageOverride,
}: {
  children: ReactNode;
  /** Tests can inject a storage; `null` simulates an unavailable localStorage. */
  storage?: StorageLike | null;
}) {
  const storageRef = useRef<StorageLike | null>(
    storageOverride === undefined ? getBrowserStorage() : storageOverride,
  );
  const [initial] = useState(() => loadSession(storageRef.current));
  const [loadStatus, setLoadStatus] = useState<LoadStatus>(initial.status);
  const [data, dispatch] = useReducer(sessionReducer, initial.data, deriveCompletion);
  const [saveOk, setSaveOk] = useState(true);
  const skipFirstSave = useRef(true);

  useEffect(() => {
    // Do not overwrite a corrupt entry before anything has changed.
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    setSaveOk(saveSession(storageRef.current, data));
  }, [data]);

  const value = useMemo<SessionContextValue>(
    () => ({
      data,
      dispatch,
      loadStatus,
      saveOk: saveOk && loadStatus !== "unavailable",
      resetSession: () => {
        clearSession(storageRef.current);
        dispatch({ type: "resetAll" });
        setLoadStatus((status) => (status === "unavailable" ? status : "empty"));
      },
      dismissLoadNotice: () => setLoadStatus((status) => (status === "corrupt" ? "ok" : status)),
    }),
    [data, loadStatus, saveOk],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession must be used inside SessionProvider");
  return context;
}
