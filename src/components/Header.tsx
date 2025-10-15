import { MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'

export function Header() {
  return (
    <header className="bg-slate-900/50 border-b border-slate-800/50 backdrop-blur-xl relative z-10">
      <div className="px-6 py-4 flex items-center gap-3">
        <motion.div 
          className="p-2 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl border border-emerald-500/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageSquare className="w-5 h-5 text-emerald-400" />
        </motion.div>
        <h1 className="text-xl font-semibold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          MozaRise
        </h1>
      </div>
    </header>
  )
}
