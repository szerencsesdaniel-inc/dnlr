export function renderBubblePath(style: string, width: number, height: number, id: number) {
  const w = width
  const h = height
  const tail = 20
  
  switch (style) {
    case 'classic':
      return (
        <svg width={w} height={h + tail} className="absolute pointer-events-none" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
          <defs>
            <filter id={`shadow-${id}`}>
              <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
              <feOffset dx="0" dy="1"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <rect x="0" y="0" width={w} height={h} rx="10" fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <path d={`M ${w * 0.15} ${h} L ${w * 0.1} ${h + tail - 5} L ${w * 0.25} ${h}`} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
        </svg>
      )
    case 'rounded':
      return (
        <svg width={w} height={h + tail} className="absolute pointer-events-none" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
          <defs>
            <filter id={`shadow-${id}`}>
              <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
              <feOffset dx="0" dy="1"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <path d={`M ${w * 0.15} ${h} L ${w * 0.1} ${h + tail - 5} L ${w * 0.25} ${h}`} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
        </svg>
      )
    case 'cloud':
      return (
        <svg width={w} height={h + tail} className="absolute pointer-events-none" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
          <defs>
            <filter id={`shadow-${id}`}>
              <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
              <feOffset dx="0" dy="1"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <circle cx={w * 0.2} cy={h * 0.5} r={h * 0.3} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.4} cy={h * 0.35} r={h * 0.35} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.6} cy={h * 0.35} r={h * 0.35} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.8} cy={h * 0.5} r={h * 0.3} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.15} cy={h * 0.85} r={h * 0.12} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.08} cy={h * 0.95} r={h * 0.08} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
        </svg>
      )
    case 'thought':
      return (
        <svg width={w} height={h + tail} className="absolute pointer-events-none" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
          <defs>
            <filter id={`shadow-${id}`}>
              <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
              <feOffset dx="0" dy="1"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <circle cx={w * 0.25} cy={h * 0.4} r={h * 0.3} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.5} cy={h * 0.35} r={h * 0.32} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.75} cy={h * 0.4} r={h * 0.3} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.2} cy={h * 0.8} r={h * 0.15} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
          <circle cx={w * 0.1} cy={h * 0.95} r={h * 0.1} fill="white" stroke="#333" strokeWidth="2" filter={`url(#shadow-${id})`} />
        </svg>
      )
    default:
      return null
  }
}
