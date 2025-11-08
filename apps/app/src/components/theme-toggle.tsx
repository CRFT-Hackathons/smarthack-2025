import type React from "react";

import { Palette, theme } from "~/lib/theme";

import Moon from "~icons/iconoir/half-moon";
import Laptop from "~icons/iconoir/laptop";
import Sun from "~icons/iconoir/sun-light";
import { Button } from "./ui/8bit";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/8bit/select";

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

export function ThemeSelector() {
  const themeCtx = theme.use();

  return (
    <Select
      value={themeCtx.palette}
      onValueChange={(val) => themeCtx.setPalette(val as Palette)}
    >
      <SelectTrigger className="w-full">
        <SelectValue font="retro" placeholder="Select theme" />
      </SelectTrigger>
      <SelectContent>
        {theme.palettes.map((theme) => (
          <SelectItem key={theme.name} value={theme.name}>
            <div className="flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block h-3 w-3 rounded-sm border border-foreground"
                style={{ backgroundColor: theme.color }}
              />
              <span className="capitalize">{theme.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
