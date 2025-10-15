import { Type, Trash2, Download, Eye, EyeOff, Upload } from 'lucide-react'
import { motion } from 'framer-motion'
import type { TextBox } from '../types'

interface SidebarProps {
  selectedBox: TextBox | undefined
  showSelectionRing: boolean
  onUpdateTextBox: (updates: Partial<TextBox>) => void
  onDeleteTextBox: () => void
  onToggleSelectionRing: () => void
  onDownloadImage: () => void
  onNewImage: () => void
}

export function Sidebar({
  selectedBox,
  showSelectionRing,
  onUpdateTextBox,
  onDeleteTextBox,
  onToggleSelectionRing,
  onDownloadImage,
  onNewImage
}: SidebarProps) {
  return (
    <div className="w-[420px] h-full bg-slate-900/80 backdrop-blur-xl border-r border-slate-800/50 flex flex-col shadow-2xl">
      <div className="flex-1 overflow-y-auto px-8 py-10 space-y-12">
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-10 pb-8 border-b border-slate-700/50">
            <motion.div 
              className="p-2 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl border border-emerald-500/30"
              whileHover={{ scale: 1.05 }}
            >
              <Type className="w-5 h-5 text-emerald-400" />
            </motion.div>
            <h3 className="text-slate-100 font-semibold text-lg">Szerkesztő</h3>
          </div>
          
          {selectedBox ? (
            <div className="space-y-10">
              {/* Text Input */}
              <div>
                <label className="text-emerald-400 text-xs font-semibold mb-4 block uppercase tracking-wide">Szöveg</label>
                <input
                  type="text"
                  value={selectedBox.text}
                  onChange={(e) => onUpdateTextBox({ text: e.target.value })}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all backdrop-blur-sm"
                  placeholder="Írj valamit..."
                />
              </div>

              {/* Font Size */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-emerald-400 text-xs font-semibold uppercase tracking-wide">Betűméret</label>
                  <span className="text-slate-100 font-semibold text-sm bg-slate-900/50 px-3 py-1 rounded-lg border border-slate-700">{selectedBox.fontSize}px</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="72"
                  value={selectedBox.fontSize}
                  onChange={(e) => onUpdateTextBox({ fontSize: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>

              {/* Font Weight & Style */}
              <div>
                <label className="text-emerald-400 text-xs font-semibold mb-4 block uppercase tracking-wide">Formázás</label>
                <div className="flex gap-2">
                  <motion.button
                    onClick={() => onUpdateTextBox({ 
                      fontWeight: selectedBox.fontWeight === 'bold' ? 'normal' : 'bold' 
                    })}
                    className={`flex-1 px-4 py-2.5 rounded-lg text-base font-bold transition-all ${
                      selectedBox.fontWeight === 'bold'
                        ? 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-900/50 text-slate-400 hover:bg-slate-900 border border-slate-700'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    B
                  </motion.button>
                  <motion.button
                    onClick={() => onUpdateTextBox({ 
                      fontStyle: selectedBox.fontStyle === 'italic' ? 'normal' : 'italic' 
                    })}
                    className={`flex-1 px-4 py-2.5 rounded-lg text-base italic transition-all ${
                      selectedBox.fontStyle === 'italic'
                        ? 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-900/50 text-slate-400 hover:bg-slate-900 border border-slate-700'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    I
                  </motion.button>
                </div>
              </div>

              {/* Text Color */}
              <div>
                <label className="text-emerald-400 text-xs font-semibold mb-4 block uppercase tracking-wide">Szöveg színe</label>
                <input
                  type="color"
                  value={selectedBox.color}
                  onChange={(e) => onUpdateTextBox({ color: e.target.value })}
                  className="w-full h-12 rounded-lg cursor-pointer border border-slate-700 hover:border-emerald-500/50 transition-all bg-slate-900/50"
                />
              </div>

              {/* Bubble Toggle */}
              <div className="pt-10 mt-10 border-t-2 border-slate-700/50">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={selectedBox.showBubble}
                      onChange={(e) => onUpdateTextBox({ showBubble: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-700 rounded-full peer peer-checked:bg-gradient-to-r peer-checked:from-emerald-500 peer-checked:to-teal-500 transition-all duration-200"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all duration-200 peer-checked:translate-x-5 shadow-lg"></div>
                  </div>
                  <span className="text-slate-300 font-medium text-sm">Buborék megjelenítése</span>
                </label>
              </div>

              {selectedBox.showBubble && (
                <>
                  <div className="h-8"></div>
                  {/* Bubble Style Selection */}
                  <div>
                    <label className="text-emerald-400 text-xs font-semibold mb-4 block uppercase tracking-wide">Buborék stílus</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['simple', 'classic', 'rounded', 'cloud', 'thought'] as const).map((style) => (
                        <motion.button
                          key={style}
                          onClick={() => onUpdateTextBox({ bubbleStyle: style })}
                          className={`px-3 py-2 rounded-lg text-base transition-all ${
                            selectedBox.bubbleStyle === style
                              ? 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-slate-900/50 text-slate-400 hover:bg-slate-900 border border-slate-700'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {style === 'simple' && '●'}
                          {style === 'classic' && '💬'}
                          {style === 'rounded' && '⭕'}
                          {style === 'cloud' && '☁️'}
                          {style === 'thought' && '💭'}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Bubble Color */}
                  <div>
                    <label className="text-emerald-400 text-xs font-semibold mb-4 block uppercase tracking-wide">Buborék színe</label>
                    <input
                      type="color"
                      value={selectedBox.bubbleColor}
                      onChange={(e) => onUpdateTextBox({ bubbleColor: e.target.value })}
                      className="w-full h-12 rounded-lg cursor-pointer border border-slate-700 hover:border-emerald-500/50 transition-all bg-slate-900/50"
                    />
                  </div>

                  {/* Bubble Padding */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-emerald-400 text-xs font-semibold uppercase tracking-wide">Térköz</label>
                      <span className="text-slate-100 font-semibold text-sm bg-slate-900/50 px-3 py-1 rounded-lg border border-slate-700">{selectedBox.bubblePadding}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="32"
                      value={selectedBox.bubblePadding}
                      onChange={(e) => onUpdateTextBox({ bubblePadding: parseInt(e.target.value) })}
                      className="w-full"
                    />
                  </div>

                  {/* Bubble Radius */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-emerald-400 text-xs font-semibold uppercase tracking-wide">Lekerekités</label>
                      <span className="text-slate-100 font-semibold text-sm bg-slate-900/50 px-3 py-1 rounded-lg border border-slate-700">{selectedBox.bubbleRadius}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={selectedBox.bubbleRadius}
                      onChange={(e) => onUpdateTextBox({ bubbleRadius: parseInt(e.target.value) })}
                      className="w-full"
                    />
                  </div>
                </>
              )}

              {/* Delete Button */}
              <motion.button
                onClick={onDeleteTextBox}
                className="w-full flex items-center justify-center gap-2 bg-red-500/20 text-red-400 px-4 py-3 rounded-lg hover:bg-red-500/30 transition-all border border-red-500/30 hover:border-red-500/50 mt-10"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Trash2 className="w-4 h-4" />
                <span className="font-medium text-sm">Törlés</span>
              </motion.button>
            </div>
          ) : (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30">
                <Type className="w-7 h-7 text-emerald-400" />
              </div>
              <p className="text-slate-400 text-sm">
                Dupla kattintással adj hozzá szöveget
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Action Buttons Section */}
        <div className="space-y-6">
          {/* Selection Ring Toggle */}
          <motion.button
            onClick={onToggleSelectionRing}
            className="w-full flex items-center justify-center gap-2 bg-slate-800/50 text-slate-300 px-4 py-3 rounded-xl hover:bg-slate-800 transition-all border border-slate-700"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {showSelectionRing ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            <span className="font-medium text-sm">{showSelectionRing ? 'Keret elrejtése' : 'Keret megjelenítése'}</span>
          </motion.button>

          {/* Download Button */}
          <motion.button
            onClick={onDownloadImage}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-3.5 rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg shadow-emerald-500/20 font-semibold"
            whileHover={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgba(16, 185, 129, 0.3)" }}
            whileTap={{ scale: 0.98 }}
          >
            <Download className="w-5 h-5" />
            <span className="text-sm">Kép mentése</span>
          </motion.button>

          {/* New Image Button */}
          <motion.button
            onClick={onNewImage}
            className="w-full flex items-center justify-center gap-2 bg-slate-800/50 text-slate-300 px-4 py-3 rounded-xl hover:bg-slate-800 transition-all border border-slate-700"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Upload className="w-5 h-5" />
            <span className="font-medium text-sm">Új kép feltöltése</span>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
