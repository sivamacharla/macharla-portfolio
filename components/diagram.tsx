import type { Diagram as DiagramData, DiagramNode } from '@/content/projects/types';

const BOX = { width: 172, height: 64 };
const STEP = { x: 236, y: 132 };
const MARGIN = { x: 4, top: 30 };

const STROKE: Record<DiagramNode['kind'], string> = {
  code: 'var(--color-muted)',
  store: 'var(--color-muted)',
  model: 'var(--color-ink)',
  check: 'var(--color-accent)',
  person: 'var(--color-accent)',
};
const KIND: Record<DiagramNode['kind'], string> = { code: 'Code', store: 'Storage', model: 'Model', check: 'Check', person: 'Person' };

const corner = ([column, row]: DiagramNode['at']) => ({ x: MARGIN.x + column * STEP.x, y: MARGIN.top + row * STEP.y });

/** The shape differs as well as the color: storage is a cylinder, a model is round, a person has a dashed edge. */
function Shape({ node }: { node: DiagramNode }) {
  const { x, y } = corner(node.at);
  const { width: w, height: h } = BOX;
  const line = { fill: 'var(--color-paper)', stroke: STROKE[node.kind], strokeWidth: node.kind === 'code' ? 1.5 : 2 };
  if (node.kind === 'store')
    return (
      <>
        <path {...line} d={`M${x} ${y + 7}v${h - 14}c0 9 ${w} 9 ${w} 0v${14 - h}`} />
        <ellipse {...line} cx={x + w / 2} cy={y + 7} rx={w / 2} ry={7} />
      </>
    );
  return <rect {...line} x={x} y={y} width={w} height={h} rx={node.kind === 'model' ? h / 2 : 3} strokeDasharray={node.kind === 'person' ? '5 4' : undefined} />;
}

/** Drawn from data in content/projects. Wide by nature, so narrow screens scroll it sideways. */
export function Diagram({ data, id }: { data: DiagramData; id: string }) {
  const columns = Math.max(...data.nodes.map((n) => n.at[0])) + 1;
  const rows = Math.max(...data.nodes.map((n) => n.at[1])) + 1;
  const width = MARGIN.x * 2 + (columns - 1) * STEP.x + BOX.width;
  const height = MARGIN.top * 2 + (rows - 1) * STEP.y + BOX.height;
  const node = (key: string) => {
    const found = data.nodes.find((n) => n.id === key);
    if (!found) throw new Error(`The diagram ${id} has no part called ${key}`);
    return found;
  };
  const around = data.boundary?.around.map((key) => corner(node(key).at));
  const kinds = [...new Set(data.nodes.map((n) => n.kind))];

  return (
    <figure data-reveal="diagram" className="mt-8">
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Architecture diagram, scrolls sideways on small screens">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={data.description} className="w-full min-w-[46rem]">
          <defs>
            <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0 8 4 0 8z" fill="var(--color-muted)" />
            </marker>
          </defs>
          {around ? (
            <>
              <rect
                x={Math.min(...around.map((p) => p.x)) - 3}
                y={Math.min(...around.map((p) => p.y)) - 12}
                width={Math.max(...around.map((p) => p.x)) - Math.min(...around.map((p) => p.x)) + BOX.width + 6}
                height={Math.max(...around.map((p) => p.y)) - Math.min(...around.map((p) => p.y)) + BOX.height + 24}
                rx="4"
                fill="var(--color-tint)"
              />
              <text x={Math.min(...around.map((p) => p.x)) + 2} y={Math.min(...around.map((p) => p.y)) - 18} fontSize="13" fill="var(--color-muted)">{data.boundary!.label}</text>
            </>
          ) : null}
          {data.edges.map((edge, i) => {
            const a = corner(node(edge.from).at);
            const b = corner(node(edge.to).at);
            const across = a.y === b.y;
            if (!across && a.x !== b.x) throw new Error(`${edge.from} and ${edge.to} share neither a row nor a column`);
            const forward = across ? Math.sign(b.x - a.x) : Math.sign(b.y - a.y);
            const from = across ? { x: a.x + (forward > 0 ? BOX.width : 0), y: a.y + BOX.height / 2 } : { x: a.x + BOX.width / 2, y: a.y + (forward > 0 ? BOX.height + 1 : -1) };
            const to = across ? { x: b.x + (forward > 0 ? -2 : BOX.width + 2), y: from.y } : { x: from.x, y: b.y + (forward > 0 ? -2 : BOX.height + 4) };
            return (
              <g key={`${edge.from}-${edge.to}`} style={{ '--i': i + 2 }}>
                <path d={`M${from.x} ${from.y}L${to.x} ${to.y}`} stroke="var(--color-muted)" strokeWidth="1.5" strokeDasharray={edge.optional ? '4 4' : undefined} markerEnd={`url(#${id}-arrow)`} />
                {edge.label ? (
                  <text x={across ? (from.x + to.x) / 2 : from.x + 9} y={across ? from.y - 8 : (from.y + to.y) / 2 + 4} textAnchor={across ? 'middle' : 'start'} fontSize="13" fill="var(--color-muted)">
                    {edge.label}
                  </text>
                ) : null}
              </g>
            );
          })}
          {data.nodes.map((n, i) => {
            const { x, y } = corner(n.at);
            const lower = n.kind === 'store' ? 5 : 0;
            return (
              <g key={n.id} style={{ '--i': i }}>
                <Shape node={n} />
                <text x={x + BOX.width / 2} y={y + (n.detail ? 28 : 37) + lower} textAnchor="middle" fontSize="15.5" fontWeight="600" fill="var(--color-ink)">{n.label}</text>
                {n.detail ? <text x={x + BOX.width / 2} y={y + 47 + lower} textAnchor="middle" fontSize="13" fill="var(--color-muted)">{n.detail}</text> : null}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
        {kinds.map((kind) => (
          <span key={kind} className="flex items-center gap-2">
            <svg viewBox="0 0 22 14" aria-hidden="true" className="h-3.5 w-5.5">
              {kind === 'store' ? (
                <path d="M2 4v6c0 4 18 4 18 0V4c0-3.5-18-3.5-18 0s18 3.5 18 0" fill="none" stroke={STROKE[kind]} strokeWidth="1.5" />
              ) : (
                <rect x="1" y="1" width="20" height="12" rx={kind === 'model' ? 6 : 1.5} fill="none" stroke={STROKE[kind]} strokeWidth="1.5" strokeDasharray={kind === 'person' ? '3 2' : undefined} />
              )}
            </svg>
            {KIND[kind]}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
