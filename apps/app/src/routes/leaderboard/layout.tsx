import { createFileRoute, Outlet } from "@tanstack/react-router";
import "~/components/ui/8bit/styles/retro.css";
import Header from "~/components/header";

export const Route = createFileRoute("/leaderboard")({
  component: LeaderboardLayout,
});

function LeaderboardLayout() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed bg-no-repeat bg-image-leaderboard">
      <Header />
      <div className="max-w-7xl p-8 md:p-0 container mx-auto mt-4">
        <Outlet />
      </div>
    </div>
  );
}
