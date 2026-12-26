"use client";

import { useId } from "react";
import type { ArchitectureDiagramData, ArchitectureNode } from "@/data/portfolio";

const NODE_W = 132;
const NODE_H = 56;
const VIEW_W = 720;
const VIEW_H = 360;

function center(node: ArchitectureNode) {
  return {
    x: node.x + NODE_W / 2,
    y: node.y + NODE_H / 2,
  };
}

function edgePath(from: ArchitectureNode, to: ArchitectureNode) {
  const start = center(from);
  const end = center(to);
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  if (Math.abs(dy) < 10) {
    const x1 = dx >= 0 ? from.x + NODE_W : from.x;
    const x2 = dx >= 0 ? to.x : to.x + NODE_W;
    return `M ${x1} ${start.y} L ${x2} ${end.y}`;
  }

  if (Math.abs(dx) < 10) {
    const y1 = dy >= 0 ? from.y + NODE_H : from.y;
    const y2 = dy >= 0 ? to.y : to.y + NODE_H;
    return `M ${start.x} ${y1} L ${end.x} ${y2}`;
  }

  const x1 = dx >= 0 ? from.x + NODE_W : from.x;
  const y1 = start.y;
  const x2 = end.x;
  const y2 = dy >= 0 ? to.y : to.y + NODE_H;
  const midX = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
}

export function ArchitectureDiagram({
  diagram,
}: {
  diagram: ArchitectureDiagramData;
}) {
  const reactId = useId();
  const nodes = new Map(diagram.nodes.map((node) => [node.id, node]));

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <p className="text-sm font-medium text-foreground">{diagram.title}</p>
        <p className="font-mono text-[10px] tracking-[0.16em] text-subtle uppercase">
          Live flow
        </p>
      </div>
      <p className="px-4 pt-3 text-xs text-subtle sm:hidden">
        Swipe sideways to view the full diagram.
      </p>
      <div className="architecture-canvas overflow-x-auto">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label={diagram.caption}
        >
          <defs>
            <pattern
              id={`${reactId}-grid`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="var(--border)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width={VIEW_W} height={VIEW_H} fill={`url(#${reactId}-grid)`} />

          {diagram.edges.map((edge, index) => {
            const from = nodes.get(edge.from);
            const to = nodes.get(edge.to);
            if (!from || !to) return null;
            const path = edgePath(from, to);
            const pathId = `${reactId}-edge-${index}`;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  id={pathId}
                  d={path}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1.5"
                  strokeDasharray={edge.dashed ? "5 5" : undefined}
                />
                <circle r="3.5" className="architecture-packet">
                  <animateMotion
                    dur="2.6s"
                    begin={`${index * 0.28}s`}
                    repeatCount="indefinite"
                    path={path}
                  />
                </circle>
              </g>
            );
          })}

          {diagram.nodes.map((node) => (
            <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
              <rect
                width={NODE_W}
                height={NODE_H}
                rx="12"
                fill="var(--background)"
                stroke="var(--border)"
              />
              <rect
                x="0"
                y="0"
                width="3"
                height={NODE_H}
                rx="1.5"
                fill="var(--accent)"
              />
              <text
                x="16"
                y="24"
                fill="var(--foreground)"
                fontSize="12"
                fontWeight="600"
              >
                {node.label}
              </text>
              <text x="16" y="40" fill="var(--muted)" fontSize="10">
                {node.sublabel}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="border-t border-border px-4 py-3 text-sm leading-6 text-muted">
        {diagram.caption}
      </p>
    </div>
  );
}
