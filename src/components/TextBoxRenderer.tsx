import { GripVertical } from 'lucide-react'
import type { TextBox } from '../types'
import { renderBubblePath } from '../utils/bubbleRenderer'

interface TextBoxRendererProps {
  box: TextBox
  isSelected: boolean
  showSelectionRing: boolean
  onMouseDown: (e: React.MouseEvent) => void
  onClick: (e: React.MouseEvent) => void
}

export function TextBoxRenderer({
  box,
  isSelected,
  showSelectionRing,
  onMouseDown,
  onClick
}: TextBoxRendererProps) {
  const textWidth = box.text.length * box.fontSize * 0.6 + box.bubblePadding * 2
  const textHeight = box.fontSize * 1.5 + box.bubblePadding * 2
  const isSimpleStyle = box.bubbleStyle === 'simple'
  
  return (
    <div
      className="absolute"
      style={{
        left: box.x,
        top: box.y,
        transform: 'translate(-50%, -50%)'
      }}
      onMouseDown={onMouseDown}
      onClick={onClick}
    >
      {/* SVG Bubble (csak ha nem simple és showBubble be van kapcsolva) */}
      {box.showBubble && !isSimpleStyle && renderBubblePath(box.bubbleStyle, textWidth, textHeight, box.id)}
      
      {/* Text Content */}
      <div
        className={`relative cursor-move select-none flex items-center justify-center ${
          isSelected && showSelectionRing ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-950 rounded-lg shadow-lg shadow-emerald-500/30' : ''
        }`}
        style={{
          width: isSimpleStyle || !box.showBubble ? 'auto' : textWidth,
          height: isSimpleStyle || !box.showBubble ? 'auto' : textHeight,
          padding: box.showBubble && isSimpleStyle ? `${box.bubblePadding}px` : box.showBubble ? '0' : '4px 8px',
          borderRadius: box.showBubble && isSimpleStyle ? `${box.bubbleRadius}px` : '4px',
          backgroundColor: box.showBubble && isSimpleStyle ? box.bubbleColor : 'transparent',
          fontSize: `${box.fontSize}px`,
          fontWeight: box.fontWeight,
          fontStyle: box.fontStyle,
          color: box.color,
          textShadow: box.showBubble ? 'none' : '2px 2px 4px rgba(0,0,0,0.3)',
          textAlign: 'center'
        }}
      >
        <div className="flex items-center gap-2">
          {isSelected && (
            <GripVertical className="w-4 h-4 opacity-50" />
          )}
          <span>{box.text}</span>
        </div>
      </div>
    </div>
  )
}
