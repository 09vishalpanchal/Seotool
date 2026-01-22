import React, { useState } from 'react';
import { Wand2, Copy, Check, Loader2, ArrowRight } from 'lucide-react';
import { humanizeContent } from '../services/geminiService';

const Humanizer: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleHumanize = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setOutputText('');
    
    try {
      const result = await humanizeContent(inputText);
      setOutputText(result);
    } catch (error) {
      console.error(error);
      setOutputText("An error occurred while processing content.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">AI Humanizer</h2>
           <p className="text-slate-500">Rewrite AI content to sound more natural and engaging.</p>
        </div>
        <button 
          onClick={handleHumanize}
          disabled={loading || !inputText}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium flex items-center shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Wand2 className="w-4 h-4 mr-2" />}
          Humanize Text
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[calc(100vh-250px)] min-h-[500px]">
        {/* Input */}
        <div className="flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 font-medium text-slate-700">
            Original Text
          </div>
          <textarea
            className="flex-1 w-full p-4 resize-none focus:outline-none text-slate-700 leading-relaxed"
            placeholder="Paste your AI-generated text here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </div>

        {/* Output */}
        <div className="flex flex-col bg-white rounded-xl border border-indigo-100 shadow-md ring-1 ring-indigo-50 overflow-hidden relative">
           <div className="p-4 bg-indigo-50/50 border-b border-indigo-100 font-medium text-indigo-900 flex justify-between items-center">
            <span>Humanized Result</span>
            {outputText && (
              <button 
                onClick={handleCopy}
                className="text-xs flex items-center space-x-1 text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            )}
          </div>
          <div className="flex-1 p-4 overflow-y-auto relative">
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                <div className="flex flex-col items-center space-y-3">
                  <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                  <p className="text-sm text-indigo-600 font-medium animate-pulse">Rewriting content...</p>
                </div>
              </div>
            ) : outputText ? (
              <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">{outputText}</p>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Wand2 className="w-12 h-12 mb-4 opacity-20" />
                <p>Result will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Humanizer;