'use client';
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/8bit/card";
import { Button } from "~/components/ui/8bit/button";
import { Badge } from "~/components/ui/8bit/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/8bit/tabs";
import "~/components/ui/8bit/styles/retro.css";
import { toast } from "sonner";

export const Route = createFileRoute("/shop/")({
  component: ShopPage,
});

interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: "powerups" | "cosmetics" | "boosters" | "special";
  rarity?: "common" | "rare" | "epic" | "legendary";
}

const shopItems: ShopItem[] = [
  // Power-ups
  {
    id: "hint-pack-5",
    name: "Pachet 5 Indicii",
    description: "5 indicii pentru a te ajuta în Practice Mode",
    price: 250,
    emoji: "💡",
    category: "powerups",
    rarity: "common",
  },
  {
    id: "hint-pack-15",
    name: "Pachet 15 Indicii",
    description: "15 indicii pentru Practice Mode - economisești 20%!",
    price: 600,
    emoji: "💡",
    category: "powerups",
    rarity: "rare",
  },
  {
    id: "time-freeze",
    name: "Îngheață Timpul",
    description: "Oprește cronometrul pentru 30 de secunde în battle",
    price: 400,
    emoji: "⏰",
    category: "powerups",
    rarity: "rare",
  },
  {
    id: "double-damage",
    name: "Damage Dublu",
    description: "Dublează damage-ul tău pentru o rundă de battle",
    price: 500,
    emoji: "⚔️",
    category: "powerups",
    rarity: "epic",
  },
  
  // Boosters
  {
    id: "xp-boost-1h",
    name: "XP Boost - 1 Oră",
    description: "+50% XP pentru 1 oră",
    price: 300,
    emoji: "⭐",
    category: "boosters",
    rarity: "common",
  },
  {
    id: "xp-boost-24h",
    name: "XP Boost - 24 Ore",
    description: "+50% XP pentru 24 de ore",
    price: 2000,
    emoji: "⭐",
    category: "boosters",
    rarity: "epic",
  },
  {
    id: "coin-boost-1h",
    name: "Coin Boost - 1 Oră",
    description: "+100% coins pentru 1 oră",
    price: 400,
    emoji: "💰",
    category: "boosters",
    rarity: "rare",
  },
  {
    id: "mega-boost-24h",
    name: "Mega Boost - 24 Ore",
    description: "+100% XP și Coins pentru 24 de ore!",
    price: 5000,
    emoji: "🚀",
    category: "boosters",
    rarity: "legendary",
  },

  // Cosmetics
  {
    id: "avatar-frame-gold",
    name: "Ramă Avatar - Aur",
    description: "Arată-ți statutul cu o ramă aurie",
    price: 1000,
    emoji: "🖼️",
    category: "cosmetics",
    rarity: "epic",
  },
  {
    id: "avatar-frame-diamond",
    name: "Ramă Avatar - Diamant",
    description: "Cea mai exclusivă ramă pentru avatar",
    price: 5000,
    emoji: "💎",
    category: "cosmetics",
    rarity: "legendary",
  },
  {
    id: "title-mathmaster",
    name: "Titlu: Math Master",
    description: "Titlu exclusiv pentru matematicieni dedicați",
    price: 1500,
    emoji: "📐",
    category: "cosmetics",
    rarity: "rare",
  },
  {
    id: "title-physicist",
    name: "Titlu: Physicist",
    description: "Pentru cei pasionați de fizică",
    price: 1500,
    emoji: "⚛️",
    category: "cosmetics",
    rarity: "rare",
  },

  // Special Items
  {
    id: "lesson-unlock",
    name: "Deblochează Lecție Premium",
    description: "Deblochează instant o lecție premium la alegere",
    price: 800,
    emoji: "🔓",
    category: "special",
    rarity: "epic",
  },
  {
    id: "name-change",
    name: "Schimbare Nume",
    description: "Schimbă-ți numele de utilizator",
    price: 1000,
    emoji: "✏️",
    category: "special",
    rarity: "rare",
  },
  {
    id: "vip-week",
    name: "VIP - 7 Zile",
    description: "Acces VIP cu beneficii exclusive pentru 7 zile",
    price: 3000,
    emoji: "👑",
    category: "special",
    rarity: "legendary",
  },
];

const rarityColors = {
  common: "bg-gray-500",
  rare: "bg-blue-500",
  epic: "bg-purple-500",
  legendary: "bg-orange-500",
};

const rarityLabels = {
  common: "Comun",
  rare: "Rar",
  epic: "Epic",
  legendary: "Legendar",
};

function ShopPage() {
  const [userCoins, setUserCoins] = useState(1337);

  const handlePurchase = (item: ShopItem) => {
    if (userCoins >= item.price) {
      setUserCoins(userCoins - item.price);
      toast.success(`Ai cumpărat ${item.name}! 🎉`);
    } else {
      toast.error("Nu ai suficiente coins! 💰");
    }
  };

  const renderShopItem = (item: ShopItem) => (
    <Card key={item.id} className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="text-5xl">{item.emoji}</div>
          {item.rarity && (
            <Badge className={`${rarityColors[item.rarity]} text-white text-xs`}>
              {rarityLabels[item.rarity]}
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg">{item.name}</CardTitle>
        <CardDescription className="text-sm">{item.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex items-center gap-2 text-2xl font-bold text-yellow-600 dark:text-yellow-400">
          <span>💰</span>
          <span>{item.price.toLocaleString()}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={() => handlePurchase(item)}
          disabled={userCoins < item.price}
          className="w-full"
        >
          {userCoins >= item.price ? "Cumpără" : "Insuficient"}
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold mb-4 retro">🛒 Shop 🛒</h1>
        <p className="text-muted-foreground text-lg mb-6">
          Cumpără power-ups, boosters și cosmetice exclusive!
        </p>
        
        {/* User Coins Display */}
        <Card className="max-w-md mx-auto border-2 border-yellow-500/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-center gap-4">
              <span className="text-3xl">💰</span>
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Coins disponibile</div>
                <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400">
                  {userCoins.toLocaleString()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shop Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-8">
          <TabsTrigger value="all">🌟 Toate</TabsTrigger>
          <TabsTrigger value="powerups">⚡ Power-ups</TabsTrigger>
          <TabsTrigger value="boosters">📈 Boosters</TabsTrigger>
          <TabsTrigger value="cosmetics">✨ Cosmetics</TabsTrigger>
          <TabsTrigger value="special">🎁 Special</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {shopItems.map(renderShopItem)}
          </div>
        </TabsContent>

        <TabsContent value="powerups">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {shopItems
              .filter((item) => item.category === "powerups")
              .map(renderShopItem)}
          </div>
        </TabsContent>

        <TabsContent value="boosters">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {shopItems
              .filter((item) => item.category === "boosters")
              .map(renderShopItem)}
          </div>
        </TabsContent>

        <TabsContent value="cosmetics">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {shopItems
              .filter((item) => item.category === "cosmetics")
              .map(renderShopItem)}
          </div>
        </TabsContent>

        <TabsContent value="special">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {shopItems
              .filter((item) => item.category === "special")
              .map(renderShopItem)}
          </div>
        </TabsContent>
      </Tabs>

      {/* Info Section */}
      <Card className="mt-12 border-2 border-primary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">ℹ️</span> Cum să obții mai multe Coins?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <span className="text-2xl">📚</span>
              <div>
                <div className="font-semibold">Completează Lecții</div>
                <div className="text-sm text-muted-foreground">Câștigă 50-100 coins per lecție</div>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <div className="font-semibold">Practice Mode</div>
                <div className="text-sm text-muted-foreground">10 coins per întrebare corectă</div>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">⚔️</span>
              <div>
                <div className="font-semibold">Câștigă Battles</div>
                <div className="text-sm text-muted-foreground">100-500 coins per victorie</div>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <div className="font-semibold">Daily Quests</div>
                <div className="text-sm text-muted-foreground">75-200 coins per quest</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

