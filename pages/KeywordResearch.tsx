import React, { useState, useMemo } from 'react';
import { Search, Loader2, DollarSign, Target, Filter, SlidersHorizontal, X, Download } from 'lucide-react';
import { generateKeywords } from '../services/geminiService';
import { KeywordData } from '../types';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const KeywordResearch: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [keywords, setKeywords] = useState<KeywordData[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [filters, setFilters] = useState({
    minVolume: '',
    maxDifficulty: '',
    minCpc: '',
    maxCpc: '',
  });

  // Mock data for sparkline charts
  const mockTrendData = Array.from({ length: 10 }, (_, i) => ({
    value: Math.floor(Math.random() * 100) + 20
  }));

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    
    setLoading(true);
    setKeywords([]);
    setShowFilters(false); // Reset filter view on new search
    setFilters({ minVolume: '', maxDifficulty: '', minCpc: '', maxCpc: '' }); // Reset filters
    try {
      const results = await generateKeywords(topic);
      setKeywords(results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (score: number) => {
    if (score < 30) return 'text-emerald-600 bg-emerald-100';
    if (score < 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const filteredKeywords = useMemo(() => {
    return keywords.filter(k => {
      const vol = filters.minVolume ? Number(filters.minVolume) : 0;
      const diff = filters.maxDifficulty ? Number(filters.maxDifficulty) : 100;
      const minC = filters.minCpc ? Number(filters.minCpc) : 0;
      const maxC = filters.maxCpc ? Number(filters.maxCpc) : 10000;

      return (
        k.volume >= vol &&
        k.difficulty <= diff &&
        k.cpc >= minC &&
        k.cpc <= maxC
      );
    });
  }, [keywords, filters]);

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ minVolume: '', maxDifficulty: '', minCpc: '', maxCpc: '' });
  };

  const handleExport = () => {
    if (filteredKeywords.length === 0) return;

    const headers = ['Keyword', 'Volume', 'Difficulty', 'CPC', 'Intent'];
    const csvContent = [
      headers.join(','),
      ...filteredKeywords.map(k => {
        // Escape double quotes in keyword by doubling them
        const escapedKeyword = k.keyword.replace(/"/g, '""');
        return [
          `"${escapedKeyword}"`,
          k.volume,
          k.difficulty,
          k.cpc.toFixed(2),
          k.intent
        ].join(',');
      })
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `keywords_${topic.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Keyword Magic Tool</h2>
        <p className="text-slate-500 mb-6">Discover high-volume, profitable keywords in seconds.</p>
        
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic or seed keyword (e.g. 'vegan recipes')"
            className="w-full pl-12 pr-4 py-4 rounded-full border border-slate-300 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 shadow-sm transition-all outline-none text-lg"
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-6 h-6" />
          <button
            type="submit"
            disabled={loading || !topic}
            className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-full font-medium transition-colors disabled:opacity-70"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Search'}
          </button>
        </form>
      </div>

      {keywords.length > 0 && (
        <div className="space-y-4 animate-fade-in">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div className="flex items-center space-x-2 text-slate-600">
               <span className="font-semibold text-slate-900">{filteredKeywords.length}</span>
               <span>keywords found</span>
               {keywords.length !== filteredKeywords.length && (
                 <span className="text-sm text-slate-500">(filtered from {keywords.length})</span>
               )}
             </div>

             <div className="flex items-center space-x-3">
               <button 
                 onClick={() => setShowFilters(!showFilters)}
                 className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                   showFilters || activeFilterCount > 0
                     ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                     : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                 }`}
               >
                 <SlidersHorizontal className="w-4 h-4" />
                 <span>Filters</span>
                 {activeFilterCount > 0 && (
                   <span className="bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                     {activeFilterCount}
                   </span>
                 )}
               </button>
               
               <button 
                 onClick={handleExport}
                 disabled={filteredKeywords.length === 0}
                 className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
               >
                 <Download className="w-4 h-4" />
                 <span>Export CSV</span>
               </button>
             </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4 animate-in slide-in-from-top-2 duration-200">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Min Volume</label>
                <input 
                  type="number"
                  placeholder="e.g. 1000"
                  value={filters.minVolume}
                  onChange={(e) => handleFilterChange('minVolume', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Max Difficulty %</label>
                <input 
                  type="number"
                  placeholder="e.g. 40"
                  max="100"
                  value={filters.maxDifficulty}
                  onChange={(e) => handleFilterChange('maxDifficulty', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
                />
              </div>
              <div>
                 <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">CPC Range ($)</label>
                 <div className="flex items-center space-x-2">
                    <input 
                      type="number"
                      placeholder="Min"
                      value={filters.minCpc}
                      onChange={(e) => handleFilterChange('minCpc', e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
                    />
                    <span className="text-slate-400">-</span>
                     <input 
                      type="number"
                      placeholder="Max"
                      value={filters.maxCpc}
                      onChange={(e) => handleFilterChange('maxCpc', e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white text-sm"
                    />
                 </div>
              </div>
              <div className="flex items-end">
                <button 
                  onClick={clearFilters}
                  className="w-full px-3 py-2 text-sm text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg border border-transparent hover:border-red-100 transition-colors flex items-center justify-center h-[38px]"
                >
                  <X className="w-4 h-4 mr-2" />
                  Clear Filters
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Keyword</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Volume</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">KD %</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">CPC</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Intent</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Trend (12mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredKeywords.length > 0 ? (
                    filteredKeywords.map((k, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-slate-900">{k.keyword}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{k.volume.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${getDifficultyColor(k.difficulty)}`}>
                            {k.difficulty}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">${k.cpc.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-600">
                            {k.intent === 'Transactional' ? <DollarSign className="w-3 h-3 mr-1" /> : <Target className="w-3 h-3 mr-1" />}
                            {k.intent}
                          </span>
                        </td>
                        <td className="px-6 py-4 h-16 w-32">
                          <div className="h-8 w-24">
                              <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={mockTrendData}>
                                  <Area 
                                    type="monotone" 
                                    dataKey="value" 
                                    stroke="#6366f1" 
                                    fill="#e0e7ff" 
                                    strokeWidth={2}
                                  />
                                </AreaChart>
                              </ResponsiveContainer>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                        No keywords found matching your filters. Try adjusting your criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KeywordResearch;