import { Collapsible, cn } from "@project/ui";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "~/components/sidebar";
import { ThemeToggle } from "~/components/theme-toggle";

import { auth } from "~/lib/auth";
import Group from "~icons/iconoir/group";
import ChevronRight from "~icons/iconoir/nav-arrow-right";
import Gauge from "~icons/iconoir/settings";
import TestTube from "~icons/iconoir/test-tube";
import User from "~icons/iconoir/user";
import Book from "~icons/iconoir/book";

export const Route = createFileRoute("/(dashboard)")({
  beforeLoad: () => auth.assertAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="overflow-clip border border-border bg-surface-2 md:rounded-lg md:peer-data-[variant=inset]:shadow-none">
        <header
          className={cn(
            "sticky top-0 z-10 flex h-14 w-full shrink-0 items-center justify-between gap-2 border-b bg-surface-2 lg:px-4 [&~*_.sticky]:[--tt:3.5rem]"
          )}
        >
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />

            {/*<Breadcrumbs />*/}
          </div>
        </header>

        <div className="relative flex flex-1 flex-col gap-4 p-4 pt-0">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <img
                    src="/logo.svg"
                    alt="CRFT Logo"
                    className="size-8 text-white"
                  />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">CRFT Studio</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {sidebarLinks.map((item) =>
              !item.items ? (
                <SidebarMenuButton
                  tooltip={item.title}
                  key={item.title}
                  asChild
                >
                  <Link to={item.url}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              ) : (
                <Collapsible.Root
                  key={item.title}
                  className="group/collapsible"
                  render={<SidebarMenuItem />}
                  defaultOpen={item.defaultOpen || false}
                >
                  <Collapsible.Trigger
                    render={<SidebarMenuButton tooltip={item.title} />}
                  >
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
                  </Collapsible.Trigger>

                  <Collapsible.Panel>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild>
                            <Link to={subItem.url}>
                              <span>{subItem.title}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </Collapsible.Panel>
                </Collapsible.Root>
              )
            )}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <Footer />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function Footer() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <span className="flex items-center justify-center">
          <ThemeToggle />
        </span>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

const sidebarLinks = [
  {
    title: "Dashboard",
    url: "/",
    icon: Gauge,
  },
  {
    title: "Classes",
    url: "/classes",
    icon: Group,
  },
  {
    title: "Students",
    url: "/students",
    icon: User,
  },
  { title: "Tests", url: "/tests", icon: TestTube },
  {
    title: "Curriculums",
    url: "/lessons",
    icon: Book,
    defaultOpen: true,
    items: [
      { title: "Physics", url: "/lessons/physics" },
      { title: "Math", url: "/lessons/math" },
      { title: "Add curriculum", url: "/lessons/add" },
    ],
  },
];
