import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Loader2, RefreshCw } from 'lucide-react';
import { detectAIContent } from '../services/geminiService';
import { DetectionResult } from '../types';

const AiDetector: React.FC = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim() || text.length < 50) {
      setError("Please enter at least 50 characters for analysis.");
      return;
    }
    setError(null);
    setLoading(true);
    setResult(null);

    try {
      const data = await detectAIContent(text);
      setResult(data);
    } catch (err) {
      setError("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">AI Content Detector</h2>
        <p className="text-slate-500 mb-6">Paste your text below to check if it appears to be AI-generated.</p>
        
        <div className="relative">
          <textarea 
            className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-slate-700"
            placeholder="Paste your content here (min 50 chars)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="absolute bottom-3 right-3 text-xs text-slate-400">
            {text.length} chars
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg flex items-center text-sm">
            <AlertCircle className="w-4 h-4 mr-2" />
            {error}
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button 
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium flex items-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <RefreshCw className="w-4 h-4 mr-2" />}
            Analyze Text
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm animate-fade-in">
          <div className="flex flex-col md:flex-row items-center md:space-x-12 space-y-8 md:space-y-0">
            
            {/* Score Gauge */}
            <div className="flex-shrink-0 text-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    className="stroke-slate-100"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    className={`${result.aiScore > 50 ? 'stroke-red-500' : 'stroke-emerald-500'} transition-all duration-1000 ease-out`}
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={440}
                    strokeDashoffset={440 - (440 * result.aiScore) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-bold text-slate-900">{result.aiScore}%</span>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">AI Score</span>
                </div>
              </div>
            </div>

            {/* Verdict */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center space-x-3">
                <h3 className="text-xl font-bold text-slate-900">Verdict:</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  result.verdict.toLowerCase().includes('ai') 
                  ? 'bg-red-100 text-red-700' 
                  : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {result.verdict}
                </span>
              </div>
              
              <p className="text-slate-600 leading-relaxed">
                {result.analysis}
              </p>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Human Probability:</span>
                  <span className="font-semibold text-emerald-600">{result.humanScore}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 mt-2 overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${result.humanScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AiDetector;