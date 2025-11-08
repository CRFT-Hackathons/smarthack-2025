# SkillTree Component

An interactive skill tree visualization component built with `@xyflow/react`.

## Features

- **Hierarchical visualization**: Displays subjects, chapters, and subchapters in a tree structure
- **Interactive nodes**: Click on subchapters to mark them as completed
- **Visual feedback**: Different colors for different node types and completion states
- **Smooth animations**: Animated edges for uncompleted items
- **Built-in controls**: Zoom, pan, minimap, and reset controls
- **Dark mode support**: Styled for both light and dark themes

## Usage

```tsx
import { SkillTree } from "~/components/skill-tree";
import { useState } from "react";

function MyComponent() {
  const [completedSubchapters, setCompletedSubchapters] = useState<Set<string>>(
    new Set()
  );

  const data = {
    matematica: {
      capitolul_1: {
        titlu: "Numere naturale",
        subcapitole: [
          {
            titlu: "Împărțirea cu rest",
            descriere: "Definiție, teorema împărțirii cu rest, proprietăți.",
          },
          // ... more subchapters
        ],
      },
      // ... more chapters
    },
  };

  const handleSubchapterClick = (subchapterId: string) => {
    setCompletedSubchapters((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(subchapterId)) {
        newSet.delete(subchapterId);
      } else {
        newSet.add(subchapterId);
      }
      return newSet;
    });
  };

  return (
    <div className="w-full h-screen">
      <SkillTree
        data={data}
        onSubchapterClick={handleSubchapterClick}
        completedSubchapters={completedSubchapters}
      />
    </div>
  );
}
```

## Props

### `data` (required)
Type: `SkillTreeData`

The skill tree data structure:
```typescript
interface SkillTreeData {
  [materie: string]: {
    [capitol: string]: {
      titlu: string;
      subcapitole: Array<{
        titlu: string;
        descriere: string;
      }>;
    };
  };
}
```

### `onSubchapterClick` (optional)
Type: `(subchapterId: string) => void`

Callback function called when a subchapter node is clicked. The `subchapterId` follows the format: `chapter-{chapterKey}-sub-{index}`

### `completedSubchapters` (optional)
Type: `Set<string>`
Default: `new Set()`

Set of completed subchapter IDs. Completed subchapters will be displayed in green with a checkmark.

## Node Types

1. **Root Node** (Amber/Yellow)
   - Displays the subject name
   - Top-level node in the tree

2. **Chapter Node** (Blue)
   - Displays chapter title and key
   - Middle-level nodes

3. **Subchapter Node** (Purple/Green)
   - Displays subchapter title and description
   - Clickable to mark as completed
   - Purple when incomplete, green when completed

## Styling

The component uses Tailwind CSS and is fully styled for both light and dark modes. All nodes have hover effects and smooth transitions.

## Controls

- **Zoom**: Use mouse wheel or the +/- buttons
- **Pan**: Click and drag the canvas
- **Minimap**: Shows an overview of the entire tree (bottom-right)
- **Reset**: Use the fit view button to reset the view

## Example Route

See `/skill-tree` route for a complete working example with state management.

