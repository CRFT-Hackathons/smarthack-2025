import { Toast } from "@project/ui";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import type React from "react";

import styles from "~/styles.css?url";
import "@project/theme/fonts";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Project/app" },
    ],
    links: [{ rel: "stylesheet", href: styles }],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument(props: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <HeadContent />
      </head>
      <body>
        <Toast.Provider>{props.children}</Toast.Provider>

        <Scripts />
      </body>
    </html>
  );
}
