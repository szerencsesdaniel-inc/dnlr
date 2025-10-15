import { useState, useRef } from 'react'
import './App.css'
import type { TextBox } from './types'
import { Header } from './components/Header'
import { UploadArea } from './components/UploadArea'
import { Sidebar } from './components/Sidebar'
import { Canvas } from './components/Canvas'
import { exportImage } from './utils/imageExporter'

function App() {
  const [image, setImage] = useState<string | null>(null)
  const [textBoxes, setTextBoxes] = useState<TextBox[]>([])
  const [selectedBox, setSelectedBox] = useState<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [showSelectionRing, setShowSelectionRing] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageContainerRef = useRef<HTMLDivElement>(null)
  
  const selectedBoxData = textBoxes.find(box => box.id === selectedBox)

  const handleFileSelect = (file: File) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      setImage(event.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleImageDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return
    
    const rect = imageContainerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newTextBox: TextBox = {
      id: Date.now(),
      text: 'Szöveg...',
      x,
      y,
      fontSize: 24,
      fontWeight: 'normal',
      fontStyle: 'normal',
      color: '#000000',
      bubbleColor: 'rgba(255, 255, 255, 0.9)',
      bubblePadding: 16,
      bubbleRadius: 12,
      showBubble: true,
      bubbleStyle: 'simple'
    }

    setTextBoxes([...textBoxes, newTextBox])
    setSelectedBox(newTextBox.id)
  }

  const updateTextBox = (id: number, updates: Partial<TextBox>) => {
    setTextBoxes(textBoxes.map(box => 
      box.id === id ? { ...box, ...updates } : box
    ))
  }

  const deleteTextBox = (id: number) => {
    setTextBoxes(textBoxes.filter(box => box.id !== id))
    if (selectedBox === id) {
      setSelectedBox(null)
    }
  }

  const handleTextBoxMouseDown = (e: React.MouseEvent, box: TextBox) => {
    e.stopPropagation()
    e.preventDefault()
    setSelectedBox(box.id)
    setIsDragging(true)
    
    if (imageContainerRef.current) {
      const rect = imageContainerRef.current.getBoundingClientRect()
      const offsetX = e.clientX - rect.left - box.x
      const offsetY = e.clientY - rect.top - box.y
      setDragOffset({ x: offsetX, y: offsetY })
      
      const newX = e.clientX - rect.left - offsetX
      const newY = e.clientY - rect.top - offsetY
      updateTextBox(box.id, { x: newX, y: newY })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && selectedBox !== null && imageContainerRef.current) {
      e.preventDefault()
      const rect = imageContainerRef.current.getBoundingClientRect()
      const newX = e.clientX - rect.left - dragOffset.x
      const newY = e.clientY - rect.top - dragOffset.y

      updateTextBox(selectedBox, { x: newX, y: newY })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleDownloadImage = async () => {
    if (!imageContainerRef.current || !image) return
    await exportImage(imageContainerRef, image, textBoxes)
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-950 flex flex-col relative">
      {/* Ambient Glow Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>
      <Header />

      <main className="flex-1 flex overflow-hidden relative z-10">
        {!image ? (
          <UploadArea onFileSelect={handleFileSelect} fileInputRef={fileInputRef} />
        ) : (
          <>
            <Sidebar
              selectedBox={selectedBoxData}
              showSelectionRing={showSelectionRing}
              onUpdateTextBox={(updates) => {
                if (selectedBox !== null) {
                  updateTextBox(selectedBox, updates)
                }
              }}
              onDeleteTextBox={() => {
                if (selectedBox !== null) {
                  deleteTextBox(selectedBox)
                }
              }}
              onToggleSelectionRing={() => setShowSelectionRing(!showSelectionRing)}
              onDownloadImage={handleDownloadImage}
              onNewImage={() => {
                setImage(null)
                setTextBoxes([])
                setSelectedBox(null)
              }}
            />
            
            <Canvas
              image={image!}
              textBoxes={textBoxes}
              selectedBox={selectedBox}
              showSelectionRing={showSelectionRing}
              imageContainerRef={imageContainerRef}
              onDoubleClick={handleImageDoubleClick}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onTextBoxMouseDown={handleTextBoxMouseDown}
              onTextBoxSelect={(id) => setSelectedBox(id)}
            />
          </>
        )}
      </main>
    </div>
  )
}

export default App
