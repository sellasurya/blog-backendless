import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UseAuth {
  name: string;
  email: string;
  objectId: string;
  userToken: string;
}

type Store = {
  user: UseAuth | null;
  login: (user: UseAuth) => void;
  logout: () => void;
};

export const UseAuth = create<Store>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    { name: "Auth" },
  ),
);
