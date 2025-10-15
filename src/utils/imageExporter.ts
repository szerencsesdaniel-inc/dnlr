import type { TextBox } from '../types'

export async function exportImage(
  imageContainerRef: React.RefObject<HTMLDivElement | null>,
  image: string,
  textBoxes: TextBox[]
): Promise<void> {
  if (!imageContainerRef.current || !image) return

  try {
    // Létrehozunk egy canvas-t
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Betöltjük az eredeti képet
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = image
    
    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = reject
    })

    // Beállítjuk a canvas méretét
    canvas.width = img.width
    canvas.height = img.height

    // Rajzoljuk a képet
    ctx.drawImage(img, 0, 0)

    // Kiszámoljuk a skálázást
    const containerImg = imageContainerRef.current.querySelector('img')
    if (!containerImg) return
    
    const scaleX = img.width / containerImg.clientWidth
    const scaleY = img.height / containerImg.clientHeight

    // Helper funkció az rgba szín konvertálásához
    const parseColor = (color: string) => {
      return color.replace(/\s+/g, '')
    }

    // Rajzoljuk a szövegdobozokat
    textBoxes.forEach(box => {
      const scaledX = box.x * scaleX
      const scaledY = box.y * scaleY
      const scaledFontSize = box.fontSize * scaleX
      const scaledPadding = box.bubblePadding * scaleX
      const scaledRadius = box.bubbleRadius * scaleX

      ctx.save()
      ctx.translate(scaledX, scaledY)

      // Beállítjuk a font-ot ELŐSZÖR (hogy a measureText működjön)
      ctx.font = `${box.fontStyle} ${box.fontWeight} ${scaledFontSize}px Arial`
      
      // Rajzoljuk a buborékot
      if (box.showBubble) {
        if (box.bubbleStyle === 'simple') {
          // Egyszerű buborék
          const textWidth = ctx.measureText(box.text).width
          const textHeight = scaledFontSize * 1.5
          
          const x = -textWidth / 2 - scaledPadding
          const y = -textHeight / 2 - scaledPadding
          const width = textWidth + scaledPadding * 2
          const height = textHeight + scaledPadding * 2
          const radius = Math.min(scaledRadius, width / 2, height / 2)
          
          // Beállítjuk a buborék színét
          const bubbleColor = parseColor(box.bubbleColor)
          ctx.fillStyle = bubbleColor
          
          ctx.beginPath()
          
          // Lekerekített téglalap rajzolása
          if (radius > 0) {
            ctx.moveTo(x + radius, y)
            ctx.lineTo(x + width - radius, y)
            ctx.arcTo(x + width, y, x + width, y + radius, radius)
            ctx.lineTo(x + width, y + height - radius)
            ctx.arcTo(x + width, y + height, x + width - radius, y + height, radius)
            ctx.lineTo(x + radius, y + height)
            ctx.arcTo(x, y + height, x, y + height - radius, radius)
            ctx.lineTo(x, y + radius)
            ctx.arcTo(x, y, x + radius, y, radius)
          } else {
            ctx.rect(x, y, width, height)
          }
          ctx.closePath()
          
          ctx.fill()
        }
      }

      // Rajzoljuk a szöveget
      ctx.fillStyle = box.color
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      
      if (!box.showBubble) {
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)'
        ctx.shadowBlur = 4 * scaleX
        ctx.shadowOffsetX = 2 * scaleX
        ctx.shadowOffsetY = 2 * scaleX
      } else {
        ctx.shadowColor = 'transparent'
        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0
      }
      
      ctx.fillText(box.text, 0, 0)
      ctx.restore()
    })

    // Letöltjük a képet
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `mozarise-${Date.now()}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }, 'image/png')
  } catch (error) {
    console.error('Hiba a kép mentése során:', error)
    alert('Hiba történt a kép mentése során!')
  }
}
