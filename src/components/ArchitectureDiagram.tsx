import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { ArchitectureEdge, ArchitectureLayer, ArchitectureNode } from '@/data/portfolio';
import { cn } from '@/lib/cn';

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  caption: string;
}

const LAYER_META: Record<ArchitectureLayer, { label: string; badgeClass: string }> = {
  input: {
    label: 'Input',
    badgeClass: 'border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300',
  },
  process: {
    label: 'Pipeline / Auth',
    badgeClass: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  },
  model: {
    label: 'ML / Scoring',
    badgeClass: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300',
  },
  backend: {
    label: 'API / Service',
    badgeClass: 'border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300',
  },
  storage: {
    label: 'Storage',
    badgeClass: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  ui: {
    label: 'Client UI',
    badgeClass: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  },
};

/**
 * Data-driven architecture diagram renderer.
 * Automatically renders any nodes/edges array from `src/data/portfolio.ts`
 * with zero hard-coded project layouts.
 */
export function ArchitectureDiagram({ nodes, edges, caption }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string | null>(nodes[0]?.id ?? null);

  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchitectureNode>();
    for (const node of nodes) map.set(node.id, node);
    return map;
  }, [nodes]);

  const connectedEdges = useMemo(() => {
    if (!selectedId) return [];
    return edges.filter((e) => e.from === selectedId || e.to === selectedId);
  }, [edges, selectedId]);

  const relatedIds = useMemo(() => {
    const set = new Set<string>();
    if (!selectedId) return set;
    set.add(selectedId);
    for (const e of connectedEdges) {
      set.add(e.from);
      set.add(e.to);
    }
    return set;
  }, [selectedId, connectedEdges]);

  const activeNode = selectedId ? nodeMap.get(selectedId) : null;

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
          System Architecture
        </span>
        <span className="text-xs text-[var(--muted)]">Click any node to inspect connections</span>
      </div>

      {/* Responsive node grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, index) => {
          const isSelected = selectedId === node.id;
          const isRelated = relatedIds.has(node.id);
          const outgoing = edges.filter((e) => e.from === node.id);
          const meta = LAYER_META[node.layer];

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={cn(
                'group relative flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-200',
                isSelected
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_24px_var(--accent-glow)]'
                  : isRelated
                    ? 'border-[var(--accent)]/45 bg-[var(--surface-muted)]'
                    : 'border-[var(--border)] bg-[var(--bg)]/70 hover:border-[var(--border-strong)]'
              )}
            >
              <div className="mb-2 flex w-full items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[var(--muted)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={cn(
                    'rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium',
                    meta.badgeClass
                  )}
                >
                  {meta.label}
                </span>
              </div>

              <span className="font-display text-sm font-semibold text-[var(--text)]">
                {node.label}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                {node.sublabel}
              </span>

              {outgoing.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-2.5 text-[10px] font-mono text-[var(--muted)] w-full">
                  {outgoing.map((edge) => {
                    const target = nodeMap.get(edge.to);
                    return (
                      <span
                        key={`${edge.from}-${edge.to}`}
                        className="inline-flex items-center gap-1 rounded bg-[var(--surface-muted)] px-1.5 py-0.5 text-[var(--text-secondary)]"
                      >
                        <ArrowRight className="h-2.5 w-2.5 text-[var(--accent)]" />
                        {target?.label ?? edge.to}
                        {edge.label ? ` (${edge.label})` : ''}
                      </span>
                    );
                  })}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Linear flow trace strip */}
      <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-4">
        {activeNode ? (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                Selected: {activeNode.label}
              </span>
              <span className="text-xs text-[var(--muted)]">— {activeNode.sublabel}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {connectedEdges.map((edge) => {
                const isIncoming = edge.to === activeNode.id;
                const peer = nodeMap.get(isIncoming ? edge.from : edge.to);
                return (
                  <button
                    key={`${edge.from}->${edge.to}`}
                    type="button"
                    onClick={() => peer && setSelectedId(peer.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                  >
                    {isIncoming ? (
                      <>
                        <span>{peer?.label ?? edge.from}</span>
                        <ArrowRight className="h-3 w-3 text-[var(--accent)]" />
                        <span className="text-[var(--accent)]">this</span>
                      </>
                    ) : (
                      <>
                        <span className="text-[var(--accent)]">this</span>
                        <ArrowRight className="h-3 w-3 text-[var(--accent)]" />
                        <span>{peer?.label ?? edge.to}</span>
                      </>
                    )}
                    {edge.label && <span className="text-[var(--muted)]">· {edge.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
            <ArrowDown className="h-3.5 w-3.5" />
            Select a component above to trace its data flow.
          </p>
        )}
      </div>

      <p className="mt-3 font-mono text-[11px] text-[var(--muted)]">{caption}</p>
    </div>
  );
}
