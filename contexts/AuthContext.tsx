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
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import api from "../src/lib/api";

export type RolePermissionsMap = Record<
  string,
  string[] | Record<string, string[]>
>;

export type User = {
  id: number;
  username: string;
  full_name: string;
  email?: string | null;
  role: string;
  permissions: string;
  role_permissions?: RolePermissionsMap | null;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => Promise<void>;
  refreshUser: (forceRefresh?: boolean) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("token");
  });

  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) return null;
    try {
      return JSON.parse(savedUser);
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  // Revalidate profil, role, & matrix hak akses terbaru di background (SWR)
  const refreshUser = useCallback(async (forceRefresh = false) => {
    const activeToken = localStorage.getItem("token");
    if (!activeToken) return;

    try {
      const res = await api.get("/auth/me", {
        params: forceRefresh ? { refresh: 1 } : undefined,
      });
      const freshUser: User | undefined = res.data?.user ?? res.data?.data;
      if (freshUser) {
        localStorage.setItem("user", JSON.stringify(freshUser));
        setUser(freshUser);
      }
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response
        ?.status;
      if (status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
      }
    }
  }, []);

  useEffect(() => {
    if (token) {
      refreshUser(false);
    }
  }, [token, refreshUser]);

  // Otomatis segarkan hak akses jika Admin mengubah Matrix Role di halaman Pengaturan
  useEffect(() => {
    const handleSettingsUpdated = () => refreshUser(true);
    window.addEventListener("settings-updated", handleSettingsUpdated);
    return () =>
      window.removeEventListener("settings-updated", handleSettingsUpdated);
  }, [refreshUser]);

  const login = (newToken: string, newUser: User) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
    navigate("/");
  };

  const logout = async () => {
    try {
      if (localStorage.getItem("token")) {
        await api.post("/auth/logout");
      }
    } catch {
      // Tetap lanjut hapus sesi lokal meski token sudah kedaluwarsa
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
      navigate("/login");
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};