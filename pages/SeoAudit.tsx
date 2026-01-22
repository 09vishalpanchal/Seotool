import React, { useState } from 'react';
import { FileText, Loader2, CheckCircle, XCircle, AlertTriangle, Lock } from 'lucide-react';
import { auditContent } from '../services/geminiService';
import { SeoAuditResult } from '../types';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const SeoAudit: React.FC = () => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SeoAuditResult | null>(null);
  const { user, recordAuditUsage } = useAuth();

  // Check if limit reached
  const isLimitReached = user?.subscription.plan === 'free' && (user.usage.auditCount >= 1);

  const handleAudit = async () => {
    if (!content.trim()) return;
    if (isLimitReached) return;

    setLoading(true);
    setResult(null);
    try {
      const data = await auditContent(content);
      setResult(data);
      await recordAuditUsage();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-500 border-emerald-500';
    if (score >= 50) return 'text-yellow-500 border-yellow-500';
    return 'text-red-500 border-red-500';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 relative">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
        
        {/* Limit Overlay */}
        {isLimitReached && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-6">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 max-w-md">
               <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Lock className="w-6 h-6 text-amber-600" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">Free Limit Reached</h3>
               <p className="text-slate-500 mb-6">You have used your 1 free website audit. Upgrade to Pro for unlimited audits and access to all tools.</p>
               <Link to="/pricing" className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors">
                 Upgrade Plan
               </Link>
            </div>
          </div>
        )}

        <h2 className="text-2xl font-bold text-slate-900 mb-2">On-Page SEO Audit</h2>
        <p className="text-slate-500 mb-6">Analyze your content for SEO best practices. Paste text or HTML source.</p>
        
        {user?.subscription.plan === 'free' && (
           <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-amber-600 bg-amber-50 border border-amber-100 px-3 py-1 rounded inline-block">
             Free Audit Used: {user.usage.auditCount} / 1
           </div>
        )}
        
        <textarea 
          className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-slate-700 font-mono text-sm"
          placeholder="Paste your article content or HTML here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isLimitReached}
        />
        
        <div className="mt-4 flex justify-end">
          <button 
            onClick={handleAudit}
            disabled={loading || content.length < 20 || !!isLimitReached}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium flex items-center shadow-sm disabled:opacity-50 transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileText className="w-4 h-4 mr-2" />}
            Run Audit
          </button>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
          {/* Score Card */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sticky top-8">
              <h3 className="font-semibold text-slate-900 mb-4">Overall Health</h3>
              <div className="flex flex-col items-center py-6">
                <div className={`w-32 h-32 rounded-full border-8 flex items-center justify-center ${getScoreColor(result.score)}`}>
                  <span className={`text-4xl font-bold ${getScoreColor(result.score).split(' ')[0]}`}>{result.score}</span>
                </div>
                <span className="mt-4 text-slate-500 font-medium">SEO Score</span>
              </div>
              
              <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Errors</span>
                  <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">{result.improvements.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Passed</span>
                  <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">{result.goodPoints.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Critical Issues */}
            {result.improvements.length > 0 && (
               <div className="bg-white rounded-xl border border-red-100 shadow-sm overflow-hidden">
                 <div className="bg-red-50 px-6 py-4 border-b border-red-100 flex items-center">
                    <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
                    <h3 className="font-semibold text-red-900">Improvements Needed</h3>
                 </div>
                 <div className="p-6 space-y-4">
                    {result.improvements.map((item, idx) => (
                      <div key={idx} className="flex items-start">
                        <XCircle className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                        <p className="text-slate-700">{item}</p>
                      </div>
                    ))}
                 </div>
               </div>
            )}

             {/* Good Points */}
             <div className="bg-white rounded-xl border border-emerald-100 shadow-sm overflow-hidden">
                 <div className="bg-emerald-50 px-6 py-4 border-b border-emerald-100 flex items-center">
                    <CheckCircle className="w-5 h-5 text-emerald-500 mr-2" />
                    <h3 className="font-semibold text-emerald-900">Passed Checks</h3>
                 </div>
                 <div className="p-6 space-y-4">
                    {result.goodPoints.map((item, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 mr-3 flex-shrink-0" />
                        <p className="text-slate-700">{item}</p>
                      </div>
                    ))}
                 </div>
               </div>

            {/* Structure Analysis */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-4">Structural Analysis</h3>
              <div className="space-y-4 divide-y divide-slate-100">
                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Title Tag</span>
                  <p className="mt-1 text-slate-700">{result.titleCheck}</p>
                </div>
                <div className="pt-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Meta Description</span>
                  <p className="mt-1 text-slate-700">{result.metaDescCheck}</p>
                </div>
                <div className="pt-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Headings</span>
                  <p className="mt-1 text-slate-700">{result.headingStructure}</p>
                </div>
                <div className="pt-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Keywords</span>
                  <p className="mt-1 text-slate-700">{result.keywordDensity}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SeoAudit;
