import { Upload } from 'lucide-react'
import { motion } from 'framer-motion'

interface UploadAreaProps {
  onFileSelect: (file: File) => void
  fileInputRef: React.RefObject<HTMLInputElement | null>
}

export function UploadArea({ onFileSelect, fileInputRef }: UploadAreaProps) {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }

  return (
    <motion.div
      onClick={() => fileInputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="h-full w-full text-center cursor-pointer hover:bg-slate-900/50 transition-all duration-300 flex flex-col items-center justify-center border-4 border-dashed border-slate-700 hover:border-emerald-500/50 m-8 rounded-2xl backdrop-blur-sm"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div 
        className="p-8 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full mb-6 border border-emerald-500/30"
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
      >
        <Upload className="w-20 h-20 text-emerald-400" />
      </motion.div>
      <motion.h2 
        className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Tölts fel egy képet
      </motion.h2>
      <motion.p 
        className="text-slate-300 mb-2 text-lg"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Kattints ide vagy húzd ide a képet
      </motion.p>
      <motion.p 
        className="text-sm text-slate-500"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        PNG, JPG, GIF formátumok támogatottak
      </motion.p>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </motion.div>
  )
}
