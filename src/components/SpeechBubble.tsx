import { useRef, useEffect, useState } from 'react'

interface SpeechBubbleProps {
  id: number
  text: string
  x: number
  y: number
  fontSize: number
  style: 'classic' | 'rounded' | 'cloud' | 'thought'
  fontWeight: 'normal' | 'bold'
  fontStyle: 'normal' | 'italic'
  textAlign: 'left' | 'center' | 'right'
  isSelected: boolean
  isEditing: boolean
  bubbleColor: string
  bubblePadding: number
  bubbleRadius: number
  showBubble: boolean
  onTextChange: (text: string) => void
  onMouseDown: (e: React.MouseEvent) => void
  onClick: () => void
  onDoubleClick: () => void
}

export const SpeechBubble = ({
  id,
  text,
  x,
  y,
  fontSize,
  style,
  fontWeight,
  fontStyle,
  textAlign,
  isSelected,
  isEditing,
  bubbleColor,
  bubblePadding,
  bubbleRadius,
  showBubble,
  onTextChange,
  onMouseDown,
  onClick,
  onDoubleClick,
}: SpeechBubbleProps) => {
  const textRef = useRef<HTMLDivElement>(null)
  const [textSize, setTextSize] = useState({ width: 0, height: 0 })

  // Szöveg méretének mérése
  useEffect(() => {
    if (textRef.current) {
      setTextSize({
        width: textRef.current.offsetWidth,
        height: textRef.current.offsetHeight,
      })
    }
  }, [text, fontSize, fontWeight, fontStyle])

  const padding = 30
  const tailHeight = 30
  const bubbleWidth = Math.max(150, textSize.width + padding * 2)
  const bubbleHeight = Math.max(80, textSize.height + padding * 2 + tailHeight)

  const renderBubblePath = () => {
    const w = bubbleWidth
    const h = bubbleHeight - tailHeight
    const tail = tailHeight
    
    switch (style) {
      case 'classic':
        return (
          <>
            {/* Main bubble body - rounded rectangle */}
            <rect
              x="5"
              y="5"
              width={w - 10}
              height={h - 10}
              rx="15"
              ry="15"
              fill="white"
              stroke="#1a1a1a"
              strokeWidth="2.5"
              strokeLinejoin="round"
              filter={`url(#shadow-${id})`}
            />
            {/* Tail */}
            <path
              d={`M ${w * 0.15} ${h} L ${w * 0.1} ${h + tail - 5} L ${w * 0.25} ${h}`}
              fill="white"
              stroke="#1a1a1a"
              strokeWidth="2.5"
              strokeLinejoin="round"
              filter={`url(#shadow-${id})`}
            />
          </>
        )
      case 'rounded':
        return (
          <>
            {/* Smooth rounded bubble */}
            <ellipse
              cx={w / 2}
              cy={h / 2}
              rx={(w - 10) / 2}
              ry={(h - 10) / 2}
              fill="white"
              stroke="#1a1a1a"
              strokeWidth="2.5"
              filter={`url(#shadow-${id})`}
            />
            {/* Tail */}
            <path
              d={`M ${w * 0.15} ${h} L ${w * 0.1} ${h + tail - 5} L ${w * 0.25} ${h}`}
              fill="white"
              stroke="#1a1a1a"
              strokeWidth="2.5"
              strokeLinejoin="round"
              filter={`url(#shadow-${id})`}
            />
          </>
        )
      case 'cloud':
        return (
          <>
            {/* Cloud shape with multiple circles */}
            <circle cx={w * 0.2} cy={h * 0.5} r={h * 0.25} fill="white" stroke="#1a1a1a" strokeWidth="2.5" filter={`url(#shadow-${id})`} />
            <circle cx={w * 0.4} cy={h * 0.3} r={h * 0.3} fill="white" stroke="#1a1a1a" strokeWidth="2.5" filter={`url(#shadow-${id})`} />
            <circle cx={w * 0.6} cy={h * 0.3} r={h * 0.3} fill="white" stroke="#1a1a1a" strokeWidth="2.5" filter={`url(#shadow-${id})`} />
            <circle cx={w * 0.8} cy={h * 0.5} r={h * 0.25} fill="white" stroke="#1a1a1a" strokeWidth="2.5" filter={`url(#shadow-${id})`} />
            {/* Small tail bubbles */}
            <circle cx={w * 0.15} cy={h * 0.8} r={h * 0.1} fill="white" stroke="#1a1a1a" strokeWidth="2" filter={`url(#shadow-${id})`} />
            <circle cx={w * 0.08} cy={h * 0.92} r={h * 0.06} fill="white" stroke="#1a1a1a" strokeWidth="2" filter={`url(#shadow-${id})`} />
          </>
        )
      case 'thought':
        return (
          <>
            {/* Thought bubble - cloud-like */}
            <circle cx={w * 0.25} cy={h * 0.35} r={h * 0.25} fill="white" stroke="#1a1a1a" strokeWidth="2.5" filter={`url(#shadow-${id})`} />
            <circle cx={w * 0.5} cy={h * 0.3} r={h * 0.28} fill="white" stroke="#1a1a1a" strokeWidth="2.5" filter={`url(#shadow-${id})`} />
            <circle cx={w * 0.75} cy={h * 0.35} r={h * 0.25} fill="white" stroke="#1a1a1a" strokeWidth="2.5" filter={`url(#shadow-${id})`} />
            {/* Thought bubbles */}
            <circle cx={w * 0.2} cy={h * 0.75} r={h * 0.12} fill="white" stroke="#1a1a1a" strokeWidth="2.5" filter={`url(#shadow-${id})`} />
            <circle cx={w * 0.1} cy={h * 0.9} r={h * 0.08} fill="white" stroke="#1a1a1a" strokeWidth="2" filter={`url(#shadow-${id})`} />
          </>
        )
    }
  }

  return (
    <div
      className={`absolute select-none ${isSelected ? 'z-50' : 'z-10'}`}
      style={{
        left: x,
        top: y,
      }}
      onMouseDown={isEditing ? undefined : onMouseDown}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      {/* SVG Bubble - háttér (csak ha showBubble false, akkor használjuk az SVG-t) */}
      {!showBubble && (
        <svg
          width={bubbleWidth}
          height={bubbleHeight}
          className="absolute top-0 left-0 pointer-events-none"
          style={{ overflow: 'visible' }}
        >
          <defs>
            <filter id={`shadow-${id}`}>
              <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
              <feOffset dx="0" dy="2"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          {renderBubblePath()}
        </svg>
      )}

      {/* Szöveg - középen a bubble-ben */}
      <div
        ref={textRef}
        contentEditable={isEditing}
        suppressContentEditableWarning
        onInput={(e) => onTextChange(e.currentTarget.textContent || '')}
        onClick={(e) => e.stopPropagation()}
        className={`relative outline-none ${isEditing ? 'cursor-text' : 'cursor-move'} ${
          isSelected ? 'ring-2 ring-indigo-400 ring-offset-2' : ''
        }`}
        style={{
          margin: showBubble ? '0' : `${padding}px`,
          padding: showBubble ? `${bubblePadding}px` : '0',
          borderRadius: showBubble ? `${bubbleRadius}px` : '0',
          backgroundColor: showBubble ? bubbleColor : 'transparent',
          fontSize: `${fontSize}px`,
          fontWeight: fontWeight,
          fontStyle: fontStyle,
          textAlign: textAlign,
          lineHeight: '1.4',
          color: '#1a1a1a',
          minWidth: '100px',
          maxWidth: '400px',
          transition: 'all 0.2s ease',
        }}
      >
        {text}
      </div>

      {/* Drag Handle */}
      {isSelected && !isEditing && (
        <div className="absolute -top-3 -right-3 w-6 h-6 bg-indigo-500 rounded-full cursor-move shadow-lg flex items-center justify-center pointer-events-auto">
          <div className="w-3 h-3 border-2 border-white rounded-full"></div>
        </div>
      )}
    </div>
  )
}
