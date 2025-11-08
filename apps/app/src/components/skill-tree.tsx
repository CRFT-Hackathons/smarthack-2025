import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
  type NodeTypes,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Alert, AlertTitle, AlertDescription } from "~/components/ui/8bit/alert";
import "~/components/ui/8bit/styles/retro.css";

// Types for the skill tree data structure
interface Subcapitol {
  titlu: string;
  descriere: string;
  completed?: boolean;
}

interface Capitol {
  titlu: string;
  subcapitole: Subcapitol[];
}

interface SkillTreeData {
  [materie: string]: {
    [capitol: string]: Capitol;
  };
}

// Custom Node Components
interface ChapterNodeData extends Record<string, unknown> {
  label: string;
  description?: string;
}

function ChapterNode({ data }: NodeProps<Node<ChapterNodeData>>) {
  return (
    <>
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-foreground!" 
        isConnectable={true}
      />
      <Alert 
        {...({ font: "retro" } as any)}
        className="w-[260px] bg-background text-foreground border-foreground"
      >
        <AlertTitle className="text-foreground text-xs leading-tight">
          {data.label}
        </AlertTitle>
        {data.description && (
          <AlertDescription className="text-muted-foreground text-[10px] mt-1 leading-tight">
            {data.description}
          </AlertDescription>
        )}
      </Alert>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-foreground!" 
        isConnectable={true}
      />
    </>
  );
}

interface SubchapterNodeData extends Record<string, unknown> {
  id: string;
  label: string;
  description?: string;
  completed?: boolean;
  onClick?: (id: string) => void;
}

function SubchapterNode({ data }: NodeProps<Node<SubchapterNodeData>>) {
  const isCompleted = data.completed || false;
  
  return (
    <>
      <Handle 
        type="target" 
        position={Position.Top} 
        className={`w-3 h-3 ${isCompleted ? 'bg-green-400!' : 'bg-foreground!'}`}
        isConnectable={true}
      />
      <Alert
        {...({ font: "retro" } as any)}
        className={`w-[300px] cursor-pointer transition-colors ${
          isCompleted
            ? "bg-green-900/20 text-green-400 border-green-400"
            : "bg-background text-foreground border-foreground hover:bg-muted"
        }`}
        onClick={() => data.onClick?.(data.id)}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            data.onClick?.(data.id);
          }
        }}
        role="button"
        tabIndex={0}
      >
        <AlertTitle className={`text-[10px] flex items-center justify-between leading-tight ${
          isCompleted ? "text-green-400" : "text-foreground"
        }`}>
          <span>{data.label}</span>
          {isCompleted && <span className="ml-2 shrink-0">✓</span>}
        </AlertTitle>
        {data.description && (
          <AlertDescription className={`text-[9px] mt-1 leading-tight ${
            isCompleted ? "text-green-400/70" : "text-muted-foreground"
          }`}>
            {data.description}
          </AlertDescription>
        )}
      </Alert>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className={`w-3 h-3 ${isCompleted ? 'bg-green-400!' : 'bg-foreground!'}`}
        isConnectable={true}
      />
    </>
  );
}

interface RootNodeData extends Record<string, unknown> {
  label: string;
}

function RootNode({ data }: NodeProps<Node<RootNodeData>>) {
  return (
    <>
      <Alert 
        {...({ font: "retro" } as any)}
        className="w-[300px] bg-background text-foreground border-foreground shadow-2xl cursor-default"
      >
        <AlertTitle className="text-foreground text-xs text-center w-full leading-tight">
          {data.label}
        </AlertTitle>
      </Alert>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-foreground!" 
        isConnectable={true}
      />
    </>
  );
}

const nodeTypes: NodeTypes = {
  root: RootNode,
  chapter: ChapterNode,
  subchapter: SubchapterNode,
};

// Main SkillTree Component
interface SkillTreeProps {
  data: SkillTreeData;
  onSubchapterClick?: (subchapterId: string) => void;
  completedSubchapters?: Set<string>;
}

export function SkillTree({
  data,
  onSubchapterClick,
  completedSubchapters = new Set(),
}: SkillTreeProps) {
  // Generate nodes and edges from the data (Assassin's Creed style - vertical columns)
  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    const horizontalSpacing = 400; // Space between chapter columns
    const verticalSpacing = 220; // Space from root to first chapter
    const subchapterVerticalSpacing = 180; // Space between subchapters

    // Get the first subject (assuming single subject for now)
    const firstEntry = Object.entries(data)[0];
    if (!firstEntry) {
      return { nodes, edges };
    }
    const [subjectKey, subjectData] = firstEntry;

    const chapters = Object.entries(subjectData);
    const totalWidth = (chapters.length - 1) * horizontalSpacing;
    const startX = -totalWidth / 2;

    // Create root node at the top center
    nodes.push({
      id: "root",
      type: "root",
      position: { x: 0, y: 0 },
      data: { label: subjectKey.charAt(0).toUpperCase() + subjectKey.slice(1) },
    });

    // Create each chapter as a vertical column
    chapters.forEach(([chapterKey, chapterData]: [string, Capitol], chapterIndex: number) => {
      const chapterId = `chapter-${chapterKey}`;
      const chapterX = startX + chapterIndex * horizontalSpacing;

      // Create chapter node
      nodes.push({
        id: chapterId,
        type: "chapter",
        position: { x: chapterX, y: verticalSpacing },
        data: {
          label: chapterData.titlu,
          description: chapterKey.replace("_", " "),
        },
      });

      // Connect root to this chapter
      edges.push({
        id: `root-${chapterId}`,
        source: "root",
        target: chapterId,
        type: "smoothstep",
        animated: false,
        style: { stroke: "#6b7280", strokeWidth: 2 },
      });

      // Create subchapter nodes in vertical progression
      const subcapitole = chapterData.subcapitole;
      let subchapterY = verticalSpacing + subchapterVerticalSpacing;

      subcapitole.forEach((subchapter: Subcapitol, subIndex: number) => {
        const subchapterId = `${chapterId}-sub-${subIndex}`;
        const isCompleted = completedSubchapters.has(subchapterId);

        nodes.push({
          id: subchapterId,
          type: "subchapter",
          position: {
            x: chapterX,
            y: subchapterY,
          },
          data: {
            id: subchapterId,
            label: subchapter.titlu,
            description: subchapter.descriere,
            completed: isCompleted,
            onClick: onSubchapterClick,
          },
        });

        // Connect to previous node in the chain (vertical progression within same chapter)
        const sourceId = subIndex === 0 ? chapterId : `${chapterId}-sub-${subIndex - 1}`;
        edges.push({
          id: `vertical-${sourceId}-${subchapterId}`,
          source: sourceId,
          target: subchapterId,
          type: "smoothstep",
          animated: !isCompleted,
          style: {
            stroke: isCompleted ? "#4ade80" : "#6b7280",
            strokeWidth: 2,
          },
        });

        subchapterY += subchapterVerticalSpacing;
      });
    });

    return { nodes, edges };
  }, [data, completedSubchapters, onSubchapterClick]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.2}
        maxZoom={1.5}
        defaultViewport={{ x: 0, y: 0, zoom: 0.6 }}
        className="bg-gray-50 dark:bg-gray-900"
        fitViewOptions={{
          padding: 0.2,
          includeHiddenNodes: false,
        }}
      >
        <Background
          gap={20}
          size={1}
          className="bg-gray-100 dark:bg-gray-800"
        />
        <Controls className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700" />
      </ReactFlow>
    </div>
  );
}

