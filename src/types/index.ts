export interface TextBox {
  id: number
  text: string
  x: number
  y: number
  fontSize: number
  fontWeight: 'normal' | 'bold'
  fontStyle: 'normal' | 'italic'
  color: string
  bubbleColor: string
  bubblePadding: number
  bubbleRadius: number
  showBubble: boolean
  bubbleStyle: 'simple' | 'classic' | 'rounded' | 'cloud' | 'thought'
}
