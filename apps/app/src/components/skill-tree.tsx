import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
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
        className="w-3 h-3 bg-blue-500!" 
        isConnectable={true}
      />
      <div className="min-w-[200px] border-2 border-blue-500 bg-blue-50 dark:bg-blue-950 shadow-lg hover:shadow-xl transition-shadow rounded-2xl">
        <div className="p-4">
          <div className="font-bold text-lg text-blue-900 dark:text-blue-100">
            {data.label}
          </div>
          {data.description && (
            <div className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              {data.description}
            </div>
          )}
        </div>
      </div>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-blue-500!" 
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
        className={`w-3 h-3 ${isCompleted ? 'bg-green-500!' : 'bg-purple-500!'}`}
        isConnectable={true}
      />
      <div
        className={`min-w-[180px] border-2 shadow-md hover:shadow-lg transition-all cursor-pointer rounded-2xl ${
          isCompleted
            ? "border-green-500 bg-green-50 dark:bg-green-950"
            : "border-purple-500 bg-purple-50 dark:bg-purple-950"
        }`}
        onClick={() => data.onClick?.(data.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            data.onClick?.(data.id);
          }
        }}
        role="button"
        tabIndex={0}
      >
        <div className="p-3">
          <div className="flex items-center justify-between mb-1">
            <div
              className={`font-semibold text-sm ${
                isCompleted
                  ? "text-green-900 dark:text-green-100"
                  : "text-purple-900 dark:text-purple-100"
              }`}
            >
              {data.label}
            </div>
            {isCompleted && (
              <span className="text-green-600 dark:text-green-400">✓</span>
            )}
          </div>
          {data.description && (
            <div
              className={`text-xs ${
                isCompleted
                  ? "text-green-700 dark:text-green-300"
                  : "text-purple-700 dark:text-purple-300"
              }`}
            >
              {data.description}
            </div>
          )}
        </div>
      </div>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className={`w-3 h-3 ${isCompleted ? 'bg-green-500!' : 'bg-purple-500!'}`}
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
    <div className="relative">
      <div className="min-w-[250px] border-4 border-amber-500 bg-linear-to-br from-amber-50 to-yellow-50 dark:from-amber-950 dark:to-yellow-950 shadow-2xl rounded-2xl">
        <div className="p-6">
          <div className="font-bold text-2xl text-amber-900 dark:text-amber-100 text-center">
            {data.label}
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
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

    const horizontalSpacing = 380; // Space between chapter columns
    const verticalSpacing = 200; // Space from root to first chapter
    const subchapterVerticalSpacing = 160; // Space between subchapters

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
        style: { stroke: "#3b82f6", strokeWidth: 2 },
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
          type: "default",
          animated: !isCompleted,
          style: {
            stroke: isCompleted ? "#22c55e" : "#a855f7",
            strokeWidth: 3,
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
        <MiniMap
          className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700"
          nodeColor={(node) => {
            if (node.type === "root") return "#f59e0b";
            if (node.type === "chapter") return "#3b82f6";
            const nodeData = node.data as SubchapterNodeData;
            return nodeData.completed ? "#22c55e" : "#a855f7";
          }}
        />
      </ReactFlow>
    </div>
  );
}

