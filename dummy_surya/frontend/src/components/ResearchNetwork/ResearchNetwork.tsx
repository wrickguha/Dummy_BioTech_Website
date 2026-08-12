import { useRef, useEffect, useState, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { networkNodes, networkEdges } from '../../data/research';

type NodeId = string;

interface TooltipState {
  nodeId: NodeId | null;
  x: number;
  y: number;
}

function getNodeColor(color: string, alpha = 1): string {
  if (color === 'teal') return `rgba(32,184,166,${alpha})`;
  if (color === 'blue') return `rgba(77,141,255,${alpha})`;
  return `rgba(247,245,240,${alpha})`;
}

export default function ResearchNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const [tooltip, setTooltip] = useState<TooltipState>({ nodeId: null, x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState<NodeId | null>(null);
  const { ref: inViewRef, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const progressRef = useRef(0);

  // Merge refs
  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      inViewRef(node);
    },
    [inViewRef]
  );

  useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const W = () => container.offsetWidth;
    const H = () => container.offsetHeight;

    let t = 0;
    const animDuration = prefersReducedMotion ? 0 : 1200;
    const startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = now - startTime;
      progressRef.current = prefersReducedMotion ? 1 : Math.min(elapsed / animDuration, 1);
      t += 0.01;

      ctx.clearRect(0, 0, W(), H());

      const w = W();
      const h = H();

      // Draw edges first
      networkEdges.forEach((edge) => {
        const fromNode = networkNodes.find((n) => n.id === edge.from);
        const toNode = networkNodes.find((n) => n.id === edge.to);
        if (!fromNode || !toNode) return;

        const fromX = (fromNode.x / 100) * w;
        const fromY = (fromNode.y / 100) * h;
        const toX = (toNode.x / 100) * w;
        const toY = (toNode.y / 100) * h;

        const isActive =
          hoveredNode === edge.from || hoveredNode === edge.to;

        const alpha = progressRef.current * (isActive ? 0.5 : 0.12);
        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(toX, toY);
        ctx.strokeStyle = isActive
          ? `rgba(32,184,166,${alpha})`
          : `rgba(77,141,255,${alpha})`;
        ctx.lineWidth = isActive ? 1 : 0.7;
        ctx.stroke();
      });

      // Draw nodes
      networkNodes.forEach((node) => {
        const nx = (node.x / 100) * w;
        const ny = (node.y / 100) * h;

        const baseR = node.size === 'large' ? 8 : node.size === 'medium' ? 5.5 : 3.5;
        const pulse = 1 + Math.sin(t + node.x * 0.1) * 0.12;
        const r = baseR * pulse * progressRef.current;

        const isHov = hoveredNode === node.id;
        const mainColor = getNodeColor(node.color);
        const glowColor = getNodeColor(node.color, 0.15);

        // Glow
        if (isHov) {
          const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, r * 4);
          grad.addColorStop(0, glowColor.replace('0.15', '0.25'));
          grad.addColorStop(1, 'transparent');
          ctx.beginPath();
          ctx.arc(nx, ny, r * 4, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Node fill
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fillStyle = isHov ? mainColor : getNodeColor(node.color, 0.6);
        ctx.fill();

        // Node border
        ctx.beginPath();
        ctx.arc(nx, ny, r + 2, 0, Math.PI * 2);
        ctx.strokeStyle = getNodeColor(node.color, isHov ? 0.8 : 0.2);
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Label (only for large/medium on desktop, and when close to fully drawn)
        if (progressRef.current > 0.7 && node.size !== 'small') {
          ctx.fillStyle = `rgba(247,245,240,${isHov ? 0.9 : 0.45})`;
          ctx.font = `${isHov ? 500 : 400} ${isHov ? 11 : 10}px Inter, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(node.label, nx, ny + r + 14);
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, [inView, hoveredNode]);

  // Mouse interaction
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const w = container.offsetWidth;
    const h = container.offsetHeight;

    let found: NodeId | null = null;
    for (const node of networkNodes) {
      const nx = (node.x / 100) * w;
      const ny = (node.y / 100) * h;
      const r = node.size === 'large' ? 16 : node.size === 'medium' ? 12 : 9;
      if (Math.hypot(mx - nx, my - ny) < r) {
        found = node.id;
        setTooltip({ nodeId: node.id, x: e.clientX, y: e.clientY });
        break;
      }
    }
    if (!found) {
      setTooltip({ nodeId: null, x: 0, y: 0 });
    }
    setHoveredNode(found);
  };

  const hoveredNodeData = networkNodes.find((n) => n.id === tooltip.nodeId);

  return (
    <section
      id="research-network"
      aria-label="Research network visualization"
      style={{
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'rgba(16,42,67,0.25)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div
          ref={setRefs}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            marginBottom: 'clamp(2.5rem, 4vw, 4rem)',
            alignItems: 'end',
          }}
        >
          <div>
            <p className="section-label" style={{ marginBottom: 16 }}>Knowledge Map</p>
            <h2
              style={{
                fontFamily: 'DM Serif Display, serif',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: '#F7F5F0',
              }}
            >
              Research<br />
              <span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.55)' }}>Network</span>
            </h2>
          </div>
          <p style={{ fontFamily: 'Inter', fontSize: '0.85rem', color: 'rgba(203,213,225,0.55)', lineHeight: 1.7 }}>
            An interactive map of interconnected research themes — hover over any node to explore its contribution to the larger scientific narrative.
          </p>
        </div>

        {/* Canvas */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(340px, 50vw, 520px)',
            borderRadius: 4,
            border: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(7,17,31,0.5)',
            overflow: 'hidden',
          }}
        >
          <canvas
            ref={canvasRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { setHoveredNode(null); setTooltip({ nodeId: null, x: 0, y: 0 }); }}
            style={{ width: '100%', height: '100%', display: 'block' }}
            role="img"
            aria-label="Interactive research network diagram showing connections between research areas"
          />

          {/* Tooltip */}
          {hoveredNodeData && tooltip.nodeId && (
            <div
              role="tooltip"
              style={{
                position: 'fixed',
                left: tooltip.x + 16,
                top: tooltip.y - 10,
                zIndex: 200,
                background: 'rgba(7,17,31,0.95)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(32,184,166,0.3)',
                borderRadius: 4,
                padding: '12px 16px',
                maxWidth: 220,
                pointerEvents: 'none',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              }}
            >
              <p style={{ fontFamily: 'Inter', fontSize: '0.65rem', color: '#20B8A6', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 5 }}>
                Research Area
              </p>
              <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.05rem', color: '#F7F5F0', marginBottom: 6 }}>
                {hoveredNodeData.label}
              </p>
              <p style={{ fontFamily: 'Inter', fontSize: '0.78rem', color: 'rgba(203,213,225,0.7)', lineHeight: 1.5 }}>
                {hoveredNodeData.description}
              </p>
            </div>
          )}
        </div>

        {/* Accessibility note */}
        <p style={{ fontFamily: 'Inter', fontSize: '0.68rem', color: 'rgba(203,213,225,0.3)', marginTop: 12 }}>
          Hover over nodes to explore research connections. The network illustrates thematic relationships between scientific research areas.
        </p>
      </div>
    </section>
  );
}
