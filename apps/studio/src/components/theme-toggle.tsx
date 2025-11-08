import { Button } from "@project/ui";
import type React from "react";

import { theme } from "~/lib/theme";

import Moon from "~icons/iconoir/half-moon";
import Laptop from "~icons/iconoir/laptop";
import Sun from "~icons/iconoir/sun-light";

export function ThemeToggle() {
  const themeCtx = theme.use();

  const toggle = (evt: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    evt.preventDefault();
    evt.stopPropagation();
    themeCtx.toggle();
  };

  return (
    <Button type="button" size="icon" onClick={toggle}>
      <Moon className="hidden dark:not-auto:block" />
      <Sun className="light:not-auto:block hidden" />
      <Laptop className="auto:block hidden" />
    </Button>
  );
}
