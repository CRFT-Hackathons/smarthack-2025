// import { Toast } from "@project/ui";
import type { QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import type React from "react";

import { Devtools } from "~/components/devtools";
import { ThemeProvider } from "~/lib/theme";
import { Toaster } from "~/components/ui/sonner";
import { CoinsProvider } from "~/contexts/coins-context";

import styles from "~/styles.css?url";
import "@project/theme/fonts";

export const Route = createRootRouteWithContext<{ client: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Project/app" },
    ],
    links: [{ rel: "stylesheet", href: styles }],
    // scripts: [
    //   {
    //     src: "//unpkg.com/react-scan/dist/auto.global.js",
    //     crossOrigin: "anonymous",
    //   },
    // ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <ThemeProvider>
      <CoinsProvider>
        <RootDocument>
          <Outlet />
        </RootDocument>
      </CoinsProvider>
    </ThemeProvider>
  );
}

function RootDocument(props: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="retro antialiased grid min-h-svh max-w-dvw grid-rows-[1fr_auto]">
        {props.children}

        {/* <footer className="mx-auto text-muted-foreground">
          <small>© 2025 crft. All rights reserved.</small>
        </footer> */}

        <Toaster />
        <Scripts />
        <Devtools />
      </body>
    </html>
  );
}
