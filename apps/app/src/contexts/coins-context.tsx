import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

const COINS_STORAGE_KEY = "crft_user_coins";
const DEFAULT_COINS = 133777;

interface CoinsContextType {
  coins: number;
  addCoins: (amount: number) => void;
  removeCoins: (amount: number) => void;
  setCoinsValue: (amount: number) => void;
  hasEnoughCoins: (amount: number) => boolean;
}

const CoinsContext = createContext<CoinsContextType | undefined>(undefined);

export function CoinsProvider({ children }: { children: ReactNode }) {
  const [coins, setCoins] = useState<number>(() => {
    // Initialize from localStorage or use default
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(COINS_STORAGE_KEY);
      return stored ? parseInt(stored, 10) : DEFAULT_COINS;
    }
    return DEFAULT_COINS;
  });

  // Update localStorage whenever coins change
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(COINS_STORAGE_KEY, coins.toString());
    }
  }, [coins]);

  const addCoins = (amount: number) => {
    setCoins((prev) => prev + amount);
  };

  const removeCoins = (amount: number) => {
    setCoins((prev) => Math.max(0, prev - amount));
  };

  const setCoinsValue = (amount: number) => {
    setCoins(Math.max(0, amount));
  };

  const hasEnoughCoins = (amount: number) => {
    return coins >= amount;
  };

  return (
    <CoinsContext.Provider
      value={{
        coins,
        addCoins,
        removeCoins,
        setCoinsValue,
        hasEnoughCoins,
      }}
    >
      {children}
    </CoinsContext.Provider>
  );
}

export function useCoins() {
  const context = useContext(CoinsContext);
  if (context === undefined) {
    throw new Error("useCoins must be used within a CoinsProvider");
  }
  return context;
}

