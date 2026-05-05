import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Loader2, RefreshCw, Type, Wand2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface MagicEditorProps {
  initialContent?: string;
  onSave: (content: string) => void;
  placeholder?: string;
}

export const MagicEditor: React.FC<MagicEditorProps> = ({ initialContent = '', onSave, placeholder }) => {
  const [content, setContent] = useState(initialContent);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedChanges, setSuggestedChanges] = useState<string | null>(null);
  const [proactiveSuggestion, setProactiveSuggestion] = useState<string | null>(null);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // Proactive check when content changes
  React.useEffect(() => {
    if (content.length > 10 && content.length < 50) {
      const timer = setTimeout(() => {
        setProactiveSuggestion("Parece que seu comunicado está curto. Quer que eu ajude a expandir com mais detalhes profissionais?");
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setProactiveSuggestion(null);
    }
  }, [content]);

  const handleMagicWrite = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Escreva um comunicado para um condomínio baseado neste pedido: ${prompt}. Seja profissional, claro e objetivo.`,
        config: {
          systemInstruction: "Você é um assistente de comunicação para síndicos de condomínios de luxo. Seu tom é profissional, prestativo e polido.",
        }
      });
      setSuggestedChanges(response.text || '');
    } catch (error) {
      console.error("Magic Write error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const applyChanges = () => {
    if (suggestedChanges) {
      setContent(suggestedChanges);
      setSuggestedChanges(null);
      setPrompt('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={placeholder || "Escreva aqui seu comunicado..."}
          className="w-full min-h-[300px] p-6 outline-none text-slate-800 leading-relaxed resize-none font-sans"
        />
        
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-slate-400 text-xs font-medium uppercase">
            <Type size={14} />
            <span>{content.length} caracteres</span>
          </div>
          <button 
            onClick={() => onSave(content)}
            className="px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors"
          >
            Salvar Comunicado
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border-2 border-dashed border-blue-100 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
            <Sparkles size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Escrita Mágica AI</h3>
            <p className="text-xs text-slate-500">Peça para a AI escrever ou melhorar seu texto</p>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-blue-400 group-focus-within:text-blue-600 transition-colors">
            <Wand2 size={18} />
          </div>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleMagicWrite()}
            placeholder="Ex: Escreva um aviso sobre manutenção de elevadores no bloco A amanhã..."
            className="w-full pl-12 pr-12 py-3 bg-blue-50/50 border border-blue-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:bg-white transition-all text-sm"
          />
          <button
            onClick={handleMagicWrite}
            disabled={isLoading || !prompt.trim()}
            className="absolute right-2 top-1.5 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {proactiveSuggestion && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="mt-4 p-3 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="p-1.5 bg-indigo-500 text-white rounded-lg">
                  <Sparkles size={14} />
                </div>
                <p className="text-xs text-indigo-700 font-medium">{proactiveSuggestion}</p>
              </div>
              <button 
                onClick={() => {
                  setPrompt(`Expandir este comunicado de forma profissional: ${content}`);
                  handleMagicWrite();
                }}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                Melhorar Agora
              </button>
            </motion.div>
          )}

          {suggestedChanges && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 overflow-hidden"
            >
              <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Sugestão da AI</span>
                  <div className="flex space-x-2 text-xs">
                    <button 
                      onClick={() => setSuggestedChanges(null)}
                      className="text-slate-400 hover:text-slate-600 font-medium"
                    >
                      Descartar
                    </button>
                    <button 
                      onClick={applyChanges}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition-colors flex items-center"
                    >
                      <RefreshCw size={12} className="mr-1.5" />
                      Aplicar no Texto
                    </button>
                  </div>
                </div>
                <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed">
                  <ReactMarkdown>{suggestedChanges}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
