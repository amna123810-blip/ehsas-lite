import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type User = { cnic: string; name: string; fatherName: string };
type StoredUser = User & { password: string };

type AuthCtx = {
  user: User | null;
  signIn: (cnic: string, password: string) => { ok: boolean; error?: string };
  signUp: (data: StoredUser) => { ok: boolean; error?: string };
  signOut: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const USERS_KEY = "ehsas_users";
const SESSION_KEY = "ehsas_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const s = localStorage.getItem(SESSION_KEY);
    if (s) setUser(JSON.parse(s));
  }, []);

  const getUsers = (): StoredUser[] => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  };

  const signIn = (cnic: string, password: string) => {
    const users = getUsers();
    const u = users.find((x) => x.cnic === cnic && x.password === password);
    if (!u) return { ok: false, error: "Credentials don't exist" };
    const session = { cnic: u.cnic, name: u.name, fatherName: u.fatherName };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  };

  const signUp = (data: StoredUser) => {
    const users = getUsers();
    if (users.find((x) => x.cnic === data.cnic))
      return { ok: false, error: "User with this CNIC already exists" };
    users.push(data);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { ok: true };
  };

  const signOut = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return <Ctx.Provider value={{ user, signIn, signUp, signOut }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be inside AuthProvider");
  return c;
}
