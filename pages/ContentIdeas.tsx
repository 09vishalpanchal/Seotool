import React, { useState } from 'react';
import { Lightbulb, Loader2, BookOpen, HelpCircle, Compass, Sparkles } from 'lucide-react';
import { generateContentIdeas } from '../services/geminiService';
import { ContentIdeasData } from '../types';

const ContentIdeas: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ContentIdeasData | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    
    setLoading(true);
    setResults(null);
    try {
      const data = await generateContentIdeas(topic);
      setResults(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Content Idea Generator</h2>
        <p className="text-slate-500 mb-6">Unleash your creativity with AI-powered blog titles, questions, and angles.</p>
        
        <form onSubmit={handleGenerate} className="max-w-2xl mx-auto relative">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic (e.g. 'Digital Marketing', 'Keto Diet')"
            className="w-full pl-12 pr-4 py-4 rounded-full border border-slate-300 focus:ring-4 focus:ring-pink-100 focus:border-pink-500 shadow-sm transition-all outline-none text-lg"
          />
          <Lightbulb className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-6 h-6" />
          <button
            type="submit"
            disabled={loading || !topic}
            className="absolute right-2 top-2 bottom-2 bg-pink-600 hover:bg-pink-700 text-white px-6 rounded-full font-medium transition-colors disabled:opacity-70 flex items-center"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate
            </>}
          </button>
        </form>
      </div>

      {results && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Blog Titles */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-indigo-100 flex items-center">
              <BookOpen className="w-5 h-5 text-indigo-600 mr-2" />
              <h3 className="font-semibold text-slate-800">Blog Titles</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {results.blogTitles.map((item, i) => (
                  <li key={i} className="flex items-start group cursor-default">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      {i + 1}
                    </span>
                    <span className="text-slate-700 leading-snug font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* User Questions */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 px-6 py-4 border-b border-amber-100 flex items-center">
              <HelpCircle className="w-5 h-5 text-amber-600 mr-2" />
              <h3 className="font-semibold text-slate-800">Common Questions</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {results.userQuestions.map((item, i) => (
                  <li key={i} className="flex items-start group cursor-default">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                      ?
                    </span>
                    <span className="text-slate-700 leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Content Angles */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 border-b border-teal-100 flex items-center">
              <Compass className="w-5 h-5 text-teal-600 mr-2" />
              <h3 className="font-semibold text-slate-800">Content Angles</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {results.contentAngles.map((item, i) => (
                  <li key={i} className="flex items-start group cursor-default">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 mr-3" />
                    <span className="text-slate-700 leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default ContentIdeas;