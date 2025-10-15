import type { TextBox } from '../types'
import { TextBoxRenderer } from './TextBoxRenderer'

interface CanvasProps {
  image: string
  textBoxes: TextBox[]
  selectedBox: number | null
  showSelectionRing: boolean
  imageContainerRef: React.RefObject<HTMLDivElement | null>
  onDoubleClick: (e: React.MouseEvent<HTMLDivElement>) => void
  onMouseMove: (e: React.MouseEvent) => void
  onMouseUp: () => void
  onTextBoxMouseDown: (e: React.MouseEvent, box: TextBox) => void
  onTextBoxSelect: (id: number) => void
}

export function Canvas({
  image,
  textBoxes,
  selectedBox,
  showSelectionRing,
  imageContainerRef,
  onDoubleClick,
  onMouseMove,
  onMouseUp,
  onTextBoxMouseDown,
  onTextBoxSelect
}: CanvasProps) {
  return (
    <div className="flex-1 flex items-center justify-center overflow-hidden bg-slate-950 p-8">
      <div
        ref={imageContainerRef}
        className="relative cursor-crosshair max-w-full max-h-full"
        onDoubleClick={onDoubleClick}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        <img
          src={image}
          alt="Uploaded"
          className="max-w-full max-h-full object-contain select-none rounded-2xl shadow-2xl shadow-black/50"
          draggable={false}
        />
        
        {/* Text Boxes */}
        {textBoxes.map(box => (
          <TextBoxRenderer
            key={box.id}
            box={box}
            isSelected={selectedBox === box.id}
            showSelectionRing={showSelectionRing}
            onMouseDown={(e) => onTextBoxMouseDown(e, box)}
            onClick={(e) => {
              e.stopPropagation()
              onTextBoxSelect(box.id)
            }}
          />
        ))}
      </div>
    </div>
  )
}
