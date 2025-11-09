"use client";
import { createFileRoute } from "@tanstack/react-router";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "~/components/ui/8bit/tabs";
import "~/components/ui/8bit/styles/retro.css";
import { toast } from "~/components/ui/8bit/toast";
import { useCoins } from "~/hooks/use-coins";
import PixelarticonsCoin from "~icons/pixelarticons/coin";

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
    name: "5 Hints Pack",
    description: "5 hints to help you in Practice Mode",
    price: 250,
    emoji: "💡",
    category: "powerups",
    rarity: "common",
  },
  {
    id: "hint-pack-15",
    name: "15 Hints Pack",
    description: "15 hints for Practice Mode - save 20%!",
    price: 600,
    emoji: "💡",
    category: "powerups",
    rarity: "rare",
  },
  {
    id: "time-freeze",
    name: "Time Freeze",
    description: "Stop the timer for 30 seconds in battle",
    price: 400,
    emoji: "⏰",
    category: "powerups",
    rarity: "rare",
  },
  {
    id: "double-damage",
    name: "Double Damage",
    description: "Double your damage for one battle round",
    price: 500,
    emoji: "⚔️",
    category: "powerups",
    rarity: "epic",
  },

  // Boosters
  {
    id: "xp-boost-1h",
    name: "XP Boost - 1 Hour",
    description: "+50% XP for 1 hour",
    price: 300,
    emoji: "⭐",
    category: "boosters",
    rarity: "common",
  },
  {
    id: "xp-boost-24h",
    name: "XP Boost - 24 Hours",
    description: "+50% XP for 24 hours",
    price: 2000,
    emoji: "⭐",
    category: "boosters",
    rarity: "epic",
  },
  {
    id: "coin-boost-1h",
    name: "Coin Boost - 1 Hour",
    description: "+100% coins for 1 hour",
    price: 400,
    emoji: "💰",
    category: "boosters",
    rarity: "rare",
  },
  {
    id: "mega-boost-24h",
    name: "Mega Boost - 24 Hours",
    description: "+100% XP and Coins for 24 hours!",
    price: 5000,
    emoji: "🚀",
    category: "boosters",
    rarity: "legendary",
  },

  // Cosmetics
  {
    id: "avatar-frame-gold",
    name: "Avatar Frame - Gold",
    description: "Show your status with a golden frame",
    price: 1000,
    emoji: "🖼️",
    category: "cosmetics",
    rarity: "epic",
  },
  {
    id: "avatar-frame-diamond",
    name: "Avatar Frame - Diamond",
    description: "The most exclusive avatar frame",
    price: 5000,
    emoji: "💎",
    category: "cosmetics",
    rarity: "legendary",
  },
  {
    id: "title-mathmaster",
    name: "Title: Math Master",
    description: "Exclusive title for dedicated mathematicians",
    price: 1500,
    emoji: "📐",
    category: "cosmetics",
    rarity: "rare",
  },
  {
    id: "title-physicist",
    name: "Title: Physicist",
    description: "For those passionate about physics",
    price: 1500,
    emoji: "⚛️",
    category: "cosmetics",
    rarity: "rare",
  },

  // Special Items
  {
    id: "lesson-unlock",
    name: "Unlock Premium Lesson",
    description: "Instantly unlock a premium lesson of your choice",
    price: 800,
    emoji: "🔓",
    category: "special",
    rarity: "epic",
  },
  {
    id: "name-change",
    name: "Name Change",
    description: "Change your username",
    price: 1000,
    emoji: "✏️",
    category: "special",
    rarity: "rare",
  },
  {
    id: "vip-week",
    name: "VIP - 7 Days",
    description: "VIP access with exclusive benefits for 7 days",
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
  common: "Common",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
};

function ShopPage() {
  const { coins: userCoins, removeCoins, hasEnoughCoins } = useCoins();

  const handlePurchase = (item: ShopItem) => {
    if (hasEnoughCoins(item.price)) {
      removeCoins(item.price);
      toast(`🎉 You purchased ${item.name}!`);
    } else {
      toast("💰 Not enough coins!");
    }
  };

  const renderShopItem = (item: ShopItem) => (
    <Card key={item.id} className="h-full flex flex-col bg-card">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="text-5xl">{item.emoji}</div>
          {item.rarity && (
            <Badge
              className={`${rarityColors[item.rarity]} text-white text-xs`}
            >
              {rarityLabels[item.rarity]}
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg">{item.name}</CardTitle>
        <CardDescription className="text-sm">
          {item.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex items-center gap-2 text-2xl font-bold text-yellow-600 dark:text-yellow-400">
          <PixelarticonsCoin className="size-6 text-yellow-400" />
          <span>{item.price.toLocaleString()}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={() => handlePurchase(item)}
          disabled={!hasEnoughCoins(item.price)}
          className="w-full"
        >
          {hasEnoughCoins(item.price) ? "Purchase" : "Insufficient"}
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
          Buy power-ups, boosters and exclusive cosmetics!
        </p>

        {/* User Coins Display */}
        <Card className="max-w-md mx-auto border-2 border-yellow-500/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-center gap-4">
              <PixelarticonsCoin className="size-16 text-yellow-500" />
              <div className="text-center">
                <div className="text-sm text-muted-foreground">
                  Available Coins
                </div>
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
          <TabsTrigger value="all">🌟 All</TabsTrigger>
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
    </div>
  );
}
