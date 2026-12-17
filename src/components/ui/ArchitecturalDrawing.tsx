import { cn } from '@/lib/utils/cn';

export type BlueprintVariant =
  | 'elevation'
  | 'section'
  | 'axonometric'
  | 'site-plan'
  | 'structural-grid'
  | 'detail-joint';

export interface ArchitecturalDrawingProps {
  variant?: BlueprintVariant;
  className?: string;
}

/**
 * Crisp architectural line-art compositions rendered in Arctic Deep Blue (#174A70)
 * and Accent Sky Blue (#2684B8) datum lines on #F8FAFC / #DCEAF4 light grounds.
 */
export function ArchitecturalDrawing({
  variant = 'elevation',
  className,
}: ArchitecturalDrawingProps) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('h-full w-full select-none', className)}
    >
      <g stroke="#DCEAF4" strokeWidth="1">
        <line x1="80" y1="0" x2="80" y2="500" />
        <line x1="240" y1="0" x2="240" y2="500" />
        <line x1="400" y1="0" x2="400" y2="500" />
        <line x1="560" y1="0" x2="560" y2="500" />
        <line x1="720" y1="0" x2="720" y2="500" />
        <line x1="0" y1="100" x2="800" y2="100" />
        <line x1="0" y1="250" x2="800" y2="250" />
        <line x1="0" y1="400" x2="800" y2="400" />
      </g>

      {variant === 'elevation' && (
        <g>
          <line x1="60" y1="390" x2="740" y2="390" stroke="#174A70" strokeWidth="2" />
          <rect x="130" y="366" width="540" height="24" fill="#DCEAF4" stroke="#174A70" strokeWidth="1.5" />
          <rect x="150" y="236" width="320" height="130" fill="#FFFFFF" stroke="#174A70" strokeWidth="1.75" />
          <rect x="470" y="266" width="180" height="100" fill="#F8FAFC" stroke="#174A70" strokeWidth="1.5" />
          <rect x="210" y="128" width="410" height="108" fill="#FFFFFF" stroke="#174A70" strokeWidth="1.75" />
          <rect x="235" y="148" width="180" height="68" fill="#DCEAF4" stroke="#2684B8" strokeWidth="1.5" />
          <line x1="295" y1="148" x2="295" y2="216" stroke="#2684B8" strokeWidth="1.25" />
          <line x1="355" y1="148" x2="355" y2="216" stroke="#2684B8" strokeWidth="1.25" />
          <rect x="175" y="254" width="210" height="112" fill="#DCEAF4" stroke="#2684B8" strokeWidth="1.5" />
          <line x1="245" y1="254" x2="245" y2="366" stroke="#2684B8" strokeWidth="1.25" />
          <line x1="315" y1="254" x2="315" y2="366" stroke="#2684B8" strokeWidth="1.25" />
          <line x1="195" y1="128" x2="635" y2="128" stroke="#2684B8" strokeWidth="2.5" />
          <line x1="100" y1="128" x2="100" y2="390" stroke="#2684B8" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="128" r="3" fill="#2684B8" />
          <circle cx="100" cy="390" r="3" fill="#2684B8" />
        </g>
      )}

      {variant === 'section' && (
        <g>
          <line x1="60" y1="400" x2="740" y2="400" stroke="#174A70" strokeWidth="2" />
          <rect x="160" y="400" width="70" height="40" fill="#DCEAF4" stroke="#2684B8" strokeWidth="1.5" />
          <rect x="365" y="400" width="70" height="40" fill="#DCEAF4" stroke="#2684B8" strokeWidth="1.5" />
          <rect x="570" y="400" width="70" height="40" fill="#DCEAF4" stroke="#2684B8" strokeWidth="1.5" />
          <rect x="150" y="384" width="500" height="16" fill="#174A70" />
          <rect x="188" y="130" width="16" height="254" fill="#2684B8" />
          <rect x="392" y="130" width="16" height="254" fill="#2684B8" />
          <rect x="596" y="130" width="16" height="254" fill="#2684B8" />
          <rect x="150" y="254" width="500" height="16" fill="#174A70" />
          <rect x="130" y="114" width="540" height="18" fill="#174A70" />
          <line x1="408" y1="270" x2="596" y2="384" stroke="#2684B8" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1="204" y1="132" x2="392" y2="254" stroke="#2684B8" strokeWidth="1.5" strokeDasharray="6 4" />
        </g>
      )}

      {variant === 'axonometric' && (
        <g>
          <polygon points="400,390 620,290 400,190 180,290" fill="#FFFFFF" stroke="#174A70" strokeWidth="1.75" />
          <polygon points="400,290 560,218 400,146 240,218" fill="#DCEAF4" stroke="#2684B8" strokeWidth="1.5" />
          <polygon points="240,218 400,290 400,190 240,118" fill="#FFFFFF" stroke="#174A70" strokeWidth="1.5" />
          <polygon points="560,218 400,290 400,190 560,118" fill="#F8FAFC" stroke="#174A70" strokeWidth="1.5" />
          <polygon points="400,190 560,118 400,46 240,118" fill="#FFFFFF" stroke="#2684B8" strokeWidth="1.75" />
          <line x1="400" y1="46" x2="400" y2="390" stroke="#2684B8" strokeWidth="1" strokeDasharray="4 4" />
        </g>
      )}

      {variant === 'site-plan' && (
        <g>
          <path d="M80,120 Q280,80 480,140 T720,110" stroke="#B8D3E8" strokeWidth="1.25" />
          <path d="M80,220 Q300,170 500,230 T720,200" stroke="#B8D3E8" strokeWidth="1.25" />
          <path d="M80,340 Q290,290 490,350 T720,320" stroke="#B8D3E8" strokeWidth="1.25" />
          <rect x="210" y="150" width="360" height="190" fill="#FFFFFF" stroke="#174A70" strokeWidth="2" />
          <rect x="245" y="185" width="140" height="120" fill="#DCEAF4" stroke="#2684B8" strokeWidth="1.5" />
          <rect x="405" y="185" width="130" height="75" fill="#F8FAFC" stroke="#174A70" strokeWidth="1.25" />
          <circle cx="670" cy="95" r="24" stroke="#2684B8" strokeWidth="1.25" />
          <path d="M670 76 L677 104 L670 98 L663 104 Z" fill="#174A70" />
        </g>
      )}

      {variant === 'structural-grid' && (
        <g>
          {[180, 326, 473, 620].map((x) =>
            [130, 250, 370].map((y) => (
              <g key={`${x}-${y}`}>
                <line x1={x} y1="90" x2={x} y2="410" stroke="#B8D3E8" strokeWidth="1" strokeDasharray="5 5" />
                <line x1="130" y1={y} x2="670" y2={y} stroke="#B8D3E8" strokeWidth="1" strokeDasharray="5 5" />
                <rect x={x - 7} y={y - 7} width="14" height="14" fill="#FFFFFF" stroke="#174A70" strokeWidth="1.75" />
                <rect x={x - 3} y={y - 3} width="6" height="6" fill="#2684B8" />
              </g>
            )),
          )}
          <rect x="180" y="130" width="440" height="240" stroke="#2684B8" strokeWidth="1.75" />
        </g>
      )}

      {variant === 'detail-joint' && (
        <g>
          <rect x="140" y="210" width="520" height="44" fill="#DCEAF4" stroke="#174A70" strokeWidth="1.75" />
          <rect x="355" y="90" width="90" height="320" fill="#FFFFFF" stroke="#174A70" strokeWidth="1.75" />
          <rect x="372" y="90" width="56" height="320" fill="#EAF3FA" stroke="#2684B8" strokeWidth="1.5" />
          <circle cx="335" cy="232" r="6" fill="#2684B8" />
          <circle cx="465" cy="232" r="6" fill="#2684B8" />
          <line x1="280" y1="232" x2="520" y2="232" stroke="#2684B8" strokeWidth="1.25" strokeDasharray="4 4" />
        </g>
      )}
    </svg>
  );
}
