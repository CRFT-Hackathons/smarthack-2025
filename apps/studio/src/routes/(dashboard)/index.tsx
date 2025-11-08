import { Button } from "@project/ui";
import { Card, Heading, Text } from "@project/ui";
import { createFileRoute } from "@tanstack/react-router";

import PlusCircle from "~icons/iconoir/plus-circle";
import Book from "~icons/iconoir/book";
import User from "~icons/iconoir/user";
import ClipboardCheck from "~icons/iconoir/clipboard-check";

export const Route = createFileRoute("/(dashboard)/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="p-6">
      <Heading as="h1" size="4xl" className="mb-6">
        Welcome back, Teacher!
      </Heading>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card.Root>
          <Card.Header>
            <Card.Title>Quick Actions</Card.Title>
          </Card.Header>
          <Card.Panel className="flex flex-col gap-4">
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Create Quiz
            </Button>
            <Button>
              <User className="mr-2 h-4 w-4" /> Add Student
            </Button>
            <Button>
              <ClipboardCheck className="mr-2 h-4 w-4" /> New Test
            </Button>
          </Card.Panel>
        </Card.Root>

        {/* Upcoming Events */}
        <Card.Root>
          <Card.Header>
            <Card.Title>Upcoming Events</Card.Title>
            <Card.Description>Your upcoming tests and deadlines.</Card.Description>
          </Card.Header>
          <Card.Panel>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="flex-1">
                  <Text weight="medium">Math Test - Chapter 5</Text>
                  <Text size="sm" className="text-muted-foreground">
                    Friday, Nov 14, 2025
                  </Text>
                </div>
                <Text size="sm" weight="medium">
                  10:00 AM
                </Text>
              </li>
              <li className="flex items-start">
                <div className="flex-1">
                  <Text weight="medium">History Quiz - The Romans</Text>
                  <Text size="sm" className="text-muted-foreground">
                    Monday, Nov 17, 2025
                  </Text>
                </div>
                <Text size="sm" weight="medium">
                  All Day
                </Text>
              </li>
              <li className="flex items-start">
                <div className="flex-1">
                  <Text weight="medium">Science Fair Project</Text>
                  <Text size="sm" className="text-muted-foreground">
                    Wednesday, Nov 26, 2025
                  </Text>
                </div>
                <Text size="sm" weight="medium">
                  Due by 5:00 PM
                </Text>
              </li>
            </ul>
          </Card.Panel>
        </Card.Root>

        {/* My Classes */}
        <Card.Root>
          <Card.Header>
            <Card.Title>My Classes</Card.Title>
          </Card.Header>
          <Card.Panel>
            <ul className="space-y-4">
              <li className="flex items-center justify-between">
                <div className="flex items-center">
                  <Book className="mr-3 h-5 w-5 text-muted-foreground" />
                  <Text weight="medium">Grade 10 - Mathematics</Text>
                </div>
                <Text size="sm" className="text-muted-foreground">
                  32 Students
                </Text>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center">
                  <Book className="mr-3 h-5 w-5 text-muted-foreground" />
                  <Text weight="medium">Grade 8 - History</Text>
                </div>
                <Text size="sm" className="text-muted-foreground">
                  28 Students
                </Text>
              </li>
              <li className="flex items-center justify-between">
                <div className="flex items-center">
                  <Book className="mr-3 h-5 w-5 text-muted-foreground" />
                  <Text weight="medium">Grade 11 - Physics</Text>
                </div>
                <Text size="sm" className="text-muted-foreground">
                  25 Students
                </Text>
              </li>
            </ul>
          </Card.Panel>
        </Card.Root>

        {/* Recent Activity */}
        <Card.Root className="lg:col-span-2">
          <Card.Header>
            <Card.Title>Recent Activity</Card.Title>
            <Card.Description>Latest submissions and quiz results.</Card.Description>
          </Card.Header>
          <Card.Panel>
            <ul className="divide-y">
              <li className="py-3 flex items-center justify-between">
                <div>
                  <Text weight="medium">John Doe</Text>
                  <Text size="sm" className="text-muted-foreground">
                    Submitted "Chapter 4 Homework"
                  </Text>
                </div>
                <Text size="sm">98%</Text>
              </li>
              <li className="py-3 flex items-center justify-between">
                <div>
                  <Text weight="medium">Jane Smith</Text>
                  <Text size="sm" className="text-muted-foreground">
                    Submitted "History Quiz"
                  </Text>
                </div>
                <Text size="sm">82%</Text>
              </li>
              <li className="py-3 flex items-center justify-between">
                <div>
                  <Text weight="medium">Peter Jones</Text>
                  <Text size="sm" className="text-muted-foreground">
                    Submitted "Chapter 4 Homework"
                  </Text>
                </div>
                <Text size="sm">75%</Text>
              </li>
            </ul>
          </Card.Panel>
        </Card.Root>
      </div>
    </div>
  );
}
