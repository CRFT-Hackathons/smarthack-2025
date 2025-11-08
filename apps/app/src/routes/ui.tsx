import { createFileRoute } from "@tanstack/react-router";
import { Button } from "~/components/ui/8bit";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/8bit/accordion";

export const Route = createFileRoute("/ui")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div>
        <Button>Button</Button>
      </div>

      <div>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. It adheres to the WAI-ARIA design pattern.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
