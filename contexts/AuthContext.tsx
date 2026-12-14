// // src/contexts/AuthContext.tsx
// import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
// import { useNavigate } from 'react-router-dom';

// type User = {
//   id: number;
//   username: string;
//   full_name: string;
//   role: string;
//   permissions: string;
// };

// type AuthContextType = {
//   user: User | null;
//   token: string | null;
//   login: (token: string, user: User) => void;
//   logout: () => void;
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   // const [user, setUser] = useState<User | null>(null);
//   // const [token, setToken] = useState<string | null>(null);

//   const [token, setToken] = useState<string | null>(() => {
//     return localStorage.getItem("token");
//   });

//   const [user, setUser] = useState<User | null>(() => {
//     const savedUser = localStorage.getItem("user");
//     if (!savedUser) return null;
//     try {
//       return JSON.parse(savedUser);
//     } catch {
//       return null;
//     }
//   });
//   const navigate = useNavigate();

//   useEffect(() => {
//     // Cek apakah ada sesi login yang tersimpan saat web direfresh
//     const storedToken = localStorage.getItem('token');
//     const storedUser = localStorage.getItem('user');

//     if (storedToken && storedUser) {
//       setToken(storedToken);
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const login = (newToken: string, newUser: User) => {
//     localStorage.setItem('token', newToken);
//     localStorage.setItem('user', JSON.stringify(newUser));
//     setToken(newToken);
//     setUser(newUser);
//     navigate('/'); // Redirect ke Beranda setelah login
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setToken(null);
//     setUser(null);
//     navigate('/login'); // Lempar kembali ke halaman Login
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
//   return context;
// };

// src/contexts/AuthContext.tsx
// import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../src/lib/api";

// export type User = {
//   id: number;
//   username: string;
//   full_name: string;
//   email?: string | null;
//   role: string;
//   permissions: string;
// };

// type AuthContextType = {
//   user: User | null;
//   token: string | null;
//   login: (token: string, user: User) => void;
//   logout: () => Promise<void>;
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [token, setToken] = useState<string | null>(() => {
//     return localStorage.getItem("token");
//   });

//   const [user, setUser] = useState<User | null>(() => {
//     const savedUser = localStorage.getItem("user");
//     if (!savedUser) return null;
//     try {
//       return JSON.parse(savedUser);
//     } catch {
//       return null;
//     }
//   });

//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedToken = localStorage.getItem("token");
//     const storedUser = localStorage.getItem("user");

//     if (storedToken && storedUser) {
//       setToken(storedToken);
//       try {
//         setUser(JSON.parse(storedUser));
//       } catch {
//         setUser(null);
//       }
//     }
//   }, []);

//   const login = (newToken: string, newUser: User) => {
//     localStorage.setItem("token", newToken);
//     localStorage.setItem("user", JSON.stringify(newUser));
//     setToken(newToken);
//     setUser(newUser);
//     navigate("/");
//   };

//   const logout = async () => {
//     try {
//       if (localStorage.getItem("token")) {
//         await api.post("/auth/logout");
//       }
//     } catch {
//       // Tetap lanjut hapus sesi lokal meski token sudah kedaluwarsa
//     } finally {
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       setToken(null);
//       setUser(null);
//       navigate("/login");
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error("useAuth must be used within an AuthProvider");
//   }
//   return context;
// };

// src/contexts/AuthContext.tsx
// import {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
//   type ReactNode,
// } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../src/lib/api";

// export type RolePermissionsMap = Record<
//   string,
//   string[] | Record<string, string[]>
// >;

// export type User = {
//   id: number;
//   username: string;
//   full_name: string;
//   email?: string | null;
//   role: string;
//   permissions: string;
//   role_permissions?: RolePermissionsMap | null;
// };

// type AuthContextType = {
//   user: User | null;
//   token: string | null;
//   login: (token: string, user: User) => void;
//   logout: () => Promise<void>;
//   refreshUser: (forceRefresh?: boolean) => Promise<void>;
// };

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [token, setToken] = useState<string | null>(() => {
//     return localStorage.getItem("token");
//   });

//   const [user, setUser] = useState<User | null>(() => {
//     const savedUser = localStorage.getItem("user");
//     if (!savedUser) return null;
//     try {
//       return JSON.parse(savedUser);
//     } catch {
//       return null;
//     }
//   });

//   const navigate = useNavigate();

//   // Revalidate profil, role, & matrix hak akses terbaru di background (SWR)
//   const refreshUser = useCallback(async (forceRefresh = false) => {
//     const activeToken = localStorage.getItem("token");
//     if (!activeToken) return;

//     try {
//       const res = await api.get("/auth/me", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const freshUser: User | undefined = res.data?.user ?? res.data?.data;
//       if (freshUser) {
//         localStorage.setItem("user", JSON.stringify(freshUser));
//         setUser(freshUser);
//       }
//     } catch (err: unknown) {
//       const status = (err as { response?: { status?: number } })?.response
//         ?.status;
//       if (status === 401) {
//         localStorage.removeItem("token");
//         localStorage.removeItem("user");
//         setToken(null);
//         setUser(null);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     if (token) {
//       refreshUser(false);
//     }
//   }, [token, refreshUser]);

//   // Otomatis segarkan hak akses jika Admin mengubah Matrix Role di halaman Pengaturan
//   useEffect(() => {
//     const handleSettingsUpdated = () => refreshUser(true);
//     window.addEventListener("settings-updated", handleSettingsUpdated);
//     return () =>
//       window.removeEventListener("settings-updated", handleSettingsUpdated);
//   }, [refreshUser]);

//   const login = (newToken: string, newUser: User) => {
//     localStorage.setItem("token", newToken);
//     localStorage.setItem("user", JSON.stringify(newUser));
//     setToken(newToken);
//     setUser(newUser);
//     navigate("/");
//   };

//   const logout = async () => {
//     try {
//       if (localStorage.getItem("token")) {
//         await api.post("/auth/logout");
//       }
//     } catch {
//       // Tetap lanjut hapus sesi lokal meski token sudah kedaluwarsa
//     } finally {
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       setToken(null);
//       setUser(null);
//       navigate("/login");
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout, refreshUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error("useAuth must be used within an AuthProvider");
//   }
//   return context;
// };

// // contexts/AuthContext.tsx
// import {
//   createContext,
//   useContext,
//   useEffect,
//   useState,
//   useCallback,
//   useRef,
//   type ReactNode,
// } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../src/lib/api";
// import { clearSwrCacheByPrefix } from "../src/lib/swrCache";
// import {
//   IDLE_TIMEOUT_MS,
//   LAST_ACTIVITY_KEY,
//   clearAuthStorageSync,
//   getStoredToken,
//   isIdleExpired,
//   markIdleLogoutNotice,
//   touchLastActivity,
// } from "../src/lib/idleSession";

// export type AuthUser = {
//   id: number;
//   name?: string;
//   full_name?: string | null;
//   username?: string;
//   email?: string | null;
//   role?: string;
//   role_permissions?: unknown;
//   [key: string]: unknown;
// };

// type AuthContextValue = {
//   user: AuthUser | null;
//   loading: boolean;
//   setUser: (u: AuthUser | null) => void;
//   login: (token: string, userData: AuthUser) => void;
//   logout: (options?: { reason?: "manual" | "idle" }) => void;
//   refreshUser: () => Promise<void>;
// };

// const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// const readInitialUserSync = (): AuthUser | null => {
//   const token = getStoredToken();
//   if (!token) return null;

//   // Cek idle SEBELUM render pertama agar Dashboard tidak pernah sempat muncul
//   if (isIdleExpired()) {
//     clearAuthStorageSync();
//     markIdleLogoutNotice();
//     return null;
//   }

//   const rawUser =
//     localStorage.getItem("user") || localStorage.getItem("auth_user");
//   if (!rawUser) return null;

//   try {
//     return JSON.parse(rawUser) as AuthUser;
//   } catch {
//     return null;
//   }
// };

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const navigate = useNavigate();

//   const [user, setUserState] = useState<AuthUser | null>(() =>
//     readInitialUserSync()
//   );
//   const [loading, setLoading] = useState<boolean>(() => {
//     const token = getStoredToken();
//     return Boolean(token) && user === null;
//   });

//   const idleTimerRef = useRef<number | null>(null);
//   const lastTouchRef = useRef<number>(0);

//   const setUser = useCallback((u: AuthUser | null) => {
//     setUserState(u);
//     if (u) {
//       localStorage.setItem("user", JSON.stringify(u));
//     } else {
//       localStorage.removeItem("user");
//       localStorage.removeItem("auth_user");
//     }
//   }, []);

//   // LOGOUT INSTAN (0ms TANPA JEDA)
//   const logout = useCallback(
//     (options?: { reason?: "manual" | "idle" }) => {
//       const reason = options?.reason ?? "manual";

//       if (idleTimerRef.current !== null) {
//         window.clearTimeout(idleTimerRef.current);
//         idleTimerRef.current = null;
//       }

//       // 1. Ambil token lalu hapus seluruh sesi & cache lokal SECARA SINKRON
//       const tokenToRevoke = clearAuthStorageSync();
//       clearSwrCacheByPrefix("bmp_");

//       if (reason === "idle") {
//         markIdleLogoutNotice();
//       }

//       // 2. Kosongkan state & pindahkan langsung ke halaman Login SAAT ITU JUGA
//       setUserState(null);
//       setLoading(false);
//       navigate("/login", {
//         replace: true,
//         state: reason === "idle" ? { idleExpired: true } : undefined,
//       });

//       // 3. Revoke token di backend secara asynchronous (fire-and-forget, tidak menahan UI)
//       if (tokenToRevoke) {
//         void api
//           .post(
//             "/auth/logout",
//             {},
//             {
//               headers: { Authorization: `Bearer ${tokenToRevoke}` },
//             }
//           )
//           .catch(() => {
//             // Abaikan error jaringan karena sisi klien sudah bersih
//           });
//       }
//     },
//     [navigate]
//   );

//   const login = useCallback((token: string, userData: AuthUser) => {
//     // Simpan ke key token utama (sesuaikan jika api.ts memakai 'auth_token')
//     localStorage.setItem("token", token);
//     localStorage.setItem("auth_token", token);
//     localStorage.setItem("user", JSON.stringify(userData));
//     touchLastActivity();
//     setUserState(userData);
//     setLoading(false);
//   }, []);

//   const refreshUser = useCallback(async () => {
//     const token = getStoredToken();
//     if (!token) {
//       setUserState(null);
//       setLoading(false);
//       return;
//     }

//     if (isIdleExpired()) {
//       logout({ reason: "idle" });
//       return;
//     }

//     try {
//       const res = await api.get("/auth/me", { params: { refresh: 1 } });
//       const freshUser: AuthUser | undefined = res.data?.data ?? res.data?.user;
//       if (freshUser) {
//         setUser(freshUser);
//       }
//     } catch {
//       // Jika token tidak valid / 401, keluarkan seketika
//       logout({ reason: "manual" });
//     } finally {
//       setLoading(false);
//     }
//   }, [logout, setUser]);

//   // Sinkronisasi awal & event settings-updated (RBAC / Profile)
//   useEffect(() => {
//     if (getStoredToken()) {
//       void refreshUser();
//     } else {
//       setLoading(false);
//     }

//     const handleSettingsUpdated = () => {
//       if (getStoredToken()) {
//         void refreshUser();
//       }
//     };
//     window.addEventListener("settings-updated", handleSettingsUpdated);
//     return () =>
//       window.removeEventListener("settings-updated", handleSettingsUpdated);
//   }, [refreshUser]);

//   // AUTO-LOGOUT 15 MENIT (REAL-TIME + TAB RESUME + CROSS-TAB SYNC)
//   useEffect(() => {
//     if (!user) return;

//     const scheduleTimer = () => {
//       if (idleTimerRef.current !== null) {
//         window.clearTimeout(idleTimerRef.current);
//       }

//       const raw = localStorage.getItem(LAST_ACTIVITY_KEY);
//       const last = raw ? Number(raw) : Date.now();
//       const elapsed = Date.now() - last;
//       const remaining = IDLE_TIMEOUT_MS - elapsed;

//       if (remaining <= 0) {
//         logout({ reason: "idle" });
//         return;
//       }

//       idleTimerRef.current = window.setTimeout(() => {
//         // Cek ulang localStorage jaga-jaga user aktif di tab lain
//         if (isIdleExpired()) {
//           logout({ reason: "idle" });
//         } else {
//           scheduleTimer();
//         }
//       }, remaining);
//     };

//     const recordActivity = () => {
//       const now = Date.now();
//       // Jika tab sempat sleep melewati 15 menit, langsung logout tanpa reset timer
//       if (isIdleExpired(now)) {
//         logout({ reason: "idle" });
//         return;
//       }
//       // Throttle penulisan localStorage setiap 5 detik agar ringan
//       if (now - lastTouchRef.current >= 5000) {
//         lastTouchRef.current = now;
//         touchLastActivity(now);
//       }
//       scheduleTimer();
//     };

//     const handleVisibilityOrFocus = () => {
//       if (document.visibilityState === "visible") {
//         if (isIdleExpired()) {
//           logout({ reason: "idle" });
//         } else {
//           scheduleTimer();
//         }
//       }
//     };

//     const handleStorageSync = (e: StorageEvent) => {
//       // Jika logout dilakukan di tab lain, tab ini langsung ikut keluar
//       if (
//         (e.key === "token" || e.key === "auth_token") &&
//         !getStoredToken()
//       ) {
//         setUserState(null);
//         navigate("/login", { replace: true });
//         return;
//       }
//       if (e.key === LAST_ACTIVITY_KEY) {
//         scheduleTimer();
//       }
//     };

//     // Pastikan timestamp awal tercatat jika belum ada
//     if (!localStorage.getItem(LAST_ACTIVITY_KEY)) {
//       touchLastActivity();
//     }
//     scheduleTimer();

//     const activityEvents: (keyof WindowEventMap)[] = [
//       "mousedown",
//       "keydown",
//       "scroll",
//       "touchstart",
//       "pointerdown",
//     ];
//     activityEvents.forEach((ev) =>
//       window.addEventListener(ev, recordActivity, { passive: true })
//     );
//     document.addEventListener("visibilitychange", handleVisibilityOrFocus);
//     window.addEventListener("focus", handleVisibilityOrFocus);
//     window.addEventListener("storage", handleStorageSync);

//     return () => {
//       if (idleTimerRef.current !== null) {
//         window.clearTimeout(idleTimerRef.current);
//         idleTimerRef.current = null;
//       }
//       activityEvents.forEach((ev) =>
//         window.removeEventListener(ev, recordActivity)
//       );
//       document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
//       window.removeEventListener("focus", handleVisibilityOrFocus);
//       window.removeEventListener("storage", handleStorageSync);
//     };
//   }, [user, logout, navigate]);

//   return (
//     <AuthContext.Provider
//       value={{ user, loading, setUser, login, logout, refreshUser }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) {
//     throw new Error("useAuth harus digunakan di dalam AuthProvider");
//   }
//   return ctx;
// }

// contexts/AuthContext.tsx
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import api from "../src/lib/api";
import { clearSwrCacheByPrefix } from "../src/lib/swrCache";
import {
  IDLE_TIMEOUT_MS,
  LAST_ACTIVITY_KEY,
  clearAuthStorageSync,
  consumeIdleLogoutNotice,
  getStoredToken,
  isIdleExpired,
  markIdleLogoutNotice,
  touchLastActivity,
} from "../src/lib/idleSession";

export type AuthUser = {
  id: number;
  name?: string;
  full_name?: string | null;
  username?: string;
  email?: string | null;
  role?: string;
  role_permissions?: unknown;
  [key: string]: unknown;
};

type AuthContextValue = {
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  setUser: (u: AuthUser | null) => void;
  login: (token: string, userData: AuthUser) => void;
  logout: (options?: { reason?: "manual" | "idle" }) => void;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const readInitialAuthSync = (): {
  token: string | null;
  user: AuthUser | null;
} => {
  const storedToken = getStoredToken();
  if (!storedToken) {
    return { token: null, user: null };
  }

  // Cek batas idle 15 menit SEBELUM frame pertama dirender (anti-flash Dashboard)
  if (isIdleExpired()) {
    clearAuthStorageSync();
    markIdleLogoutNotice();
    return { token: null, user: null };
  }

  const rawUser =
    localStorage.getItem("user") || localStorage.getItem("auth_user");
  if (!rawUser) {
    return { token: storedToken, user: null };
  }

  try {
    return { token: storedToken, user: JSON.parse(rawUser) as AuthUser };
  } catch {
    return { token: storedToken, user: null };
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();

  const initialAuthRef = useRef<{
    token: string | null;
    user: AuthUser | null;
  } | null>(null);
  if (initialAuthRef.current === null) {
    initialAuthRef.current = readInitialAuthSync();
  }

  const [token, setTokenState] = useState<string | null>(
    () => initialAuthRef.current!.token
  );
  const [user, setUserState] = useState<AuthUser | null>(
    () => initialAuthRef.current!.user
  );
  const [loading, setLoading] = useState<boolean>(
    () =>
      Boolean(initialAuthRef.current!.token) &&
      initialAuthRef.current!.user === null
  );

  const idleTimerRef = useRef<number | null>(null);
  const lastTouchRef = useRef<number>(0);

  const setUser = useCallback((u: AuthUser | null) => {
    setUserState(u);
    if (u) {
      localStorage.setItem("user", JSON.stringify(u));
    } else {
      localStorage.removeItem("user");
      localStorage.removeItem("auth_user");
    }
  }, []);

  // LOGOUT INSTAN (0ms TANPA JEDA)
  const logout = useCallback(
    (options?: { reason?: "manual" | "idle" }) => {
      const reason = options?.reason ?? "manual";

      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }

      // 1. Hapus seluruh sesi & cache lokal SECARA SINKRON
      const tokenToRevoke = clearAuthStorageSync();
      clearSwrCacheByPrefix("bmp_");

      if (reason === "idle") {
        markIdleLogoutNotice();
      }

      // 2. Kosongkan state & langsung arahkan ke /login SAAT ITU JUGA
      setTokenState(null);
      setUserState(null);
      setLoading(false);
      navigate("/login", {
        replace: true,
        state: reason === "idle" ? { idleExpired: true } : undefined,
      });

      // 3. Revoke token di backend di latar belakang (fire-and-forget)
      if (tokenToRevoke) {
        void api
          .post(
            "/auth/logout",
            {},
            {
              headers: { Authorization: `Bearer ${tokenToRevoke}` },
            }
          )
          .catch(() => {
            // Abaikan error jaringan karena sesi lokal sudah dibersihkan
          });
      }
    },
    [navigate]
  );

  const login = useCallback(
    (newToken: string, userData: AuthUser) => {
      localStorage.setItem("token", newToken);
      localStorage.setItem("auth_token", newToken);
      localStorage.setItem("user", JSON.stringify(userData));
      consumeIdleLogoutNotice();
      touchLastActivity();

      setTokenState(newToken);
      setUserState(userData);
      setLoading(false);
      navigate("/", { replace: true });
    },
    [navigate]
  );

  const refreshUser = useCallback(async () => {
    const activeToken = getStoredToken();
    if (!activeToken) {
      setTokenState(null);
      setUserState(null);
      setLoading(false);
      return;
    }

    if (isIdleExpired()) {
      logout({ reason: "idle" });
      return;
    }

    try {
      const res = await api.get("/auth/me", { params: { refresh: 1 } });
      const freshUser: AuthUser | undefined = res.data?.data ?? res.data?.user;
      if (freshUser) {
        setUser(freshUser);
      }
    } catch {
      logout({ reason: "manual" });
    } finally {
      setLoading(false);
    }
  }, [logout, setUser]);

  // Sinkronisasi awal & event settings-updated (RBAC / Profile)
  useEffect(() => {
    if (getStoredToken()) {
      void refreshUser();
    } else {
      setLoading(false);
    }

    const handleSettingsUpdated = () => {
      if (getStoredToken()) {
        void refreshUser();
      }
    };
    window.addEventListener("settings-updated", handleSettingsUpdated);
    return () =>
      window.removeEventListener("settings-updated", handleSettingsUpdated);
  }, [refreshUser]);

  // AUTO-LOGOUT 15 MENIT TERPUSAT (REAL-TIME + TAB RESUME + CROSS-TAB SYNC)
  useEffect(() => {
    if (!token) return;

    const scheduleTimer = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }

      const raw = localStorage.getItem(LAST_ACTIVITY_KEY);
      const last = raw ? Number(raw) : Date.now();
      const remaining = IDLE_TIMEOUT_MS - (Date.now() - last);

      if (remaining <= 0) {
        logout({ reason: "idle" });
        return;
      }

      idleTimerRef.current = window.setTimeout(() => {
        if (isIdleExpired()) {
          logout({ reason: "idle" });
        } else {
          scheduleTimer();
        }
      }, remaining);
    };

    const recordActivity = () => {
      const now = Date.now();
      if (isIdleExpired(now)) {
        logout({ reason: "idle" });
        return;
      }
      if (now - lastTouchRef.current >= 5000) {
        lastTouchRef.current = now;
        touchLastActivity(now);
      }
      scheduleTimer();
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        if (isIdleExpired()) {
          logout({ reason: "idle" });
        } else {
          scheduleTimer();
        }
      }
    };

    const handleStorageSync = (e: StorageEvent) => {
      if (
        (e.key === "token" || e.key === "auth_token") &&
        !getStoredToken()
      ) {
        setTokenState(null);
        setUserState(null);
        navigate("/login", { replace: true });
        return;
      }
      if (e.key === LAST_ACTIVITY_KEY) {
        scheduleTimer();
      }
    };

    if (!localStorage.getItem(LAST_ACTIVITY_KEY)) {
      touchLastActivity();
    }
    scheduleTimer();

    const activityEvents: (keyof WindowEventMap)[] = [
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "pointerdown",
    ];
    activityEvents.forEach((ev) =>
      window.addEventListener(ev, recordActivity, { passive: true })
    );
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);
    window.addEventListener("focus", handleVisibilityOrFocus);
    window.addEventListener("storage", handleStorageSync);

    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
      activityEvents.forEach((ev) =>
        window.removeEventListener(ev, recordActivity)
      );
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      window.removeEventListener("storage", handleStorageSync);
    };
  }, [token, logout, navigate]);

  return (
    <AuthContext.Provider
      value={{ token, user, loading, setUser, login, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }
  return ctx;
}