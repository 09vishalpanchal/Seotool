import React from 'react';
import { Link } from 'react-router-dom';
import { ScanSearch, Wand2, Search, FileText, ArrowRight, Lightbulb } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', score: 65 },
  { name: 'Tue', score: 72 },
  { name: 'Wed', score: 68 },
  { name: 'Thu', score: 85 },
  { name: 'Fri', score: 82 },
  { name: 'Sat', score: 90 },
  { name: 'Sun', score: 95 },
];

const Dashboard: React.FC = () => {
  const tools = [
    {
      name: 'AI Content Detector',
      desc: 'Check if your content is AI-generated with high accuracy.',
      icon: ScanSearch,
      path: '/detector',
      color: 'bg-blue-500'
    },
    {
      name: 'Humanizer',
      desc: 'Rewrite AI text to sound natural and bypass detection.',
      icon: Wand2,
      path: '/humanizer',
      color: 'bg-purple-500'
    },
    {
      name: 'Keyword Research',
      desc: 'Find high-volume, low-difficulty keywords for your niche.',
      icon: Search,
      path: '/keywords',
      color: 'bg-orange-500'
    },
    {
      name: 'SEO Site Audit',
      desc: 'Analyze your on-page SEO factors and get actionable tips.',
      icon: FileText,
      path: '/audit',
      color: 'bg-emerald-500'
    },
    {
      name: 'Content Ideas',
      desc: 'Generate creative blog titles, topics, and content angles.',
      icon: Lightbulb,
      path: '/content-ideas',
      color: 'bg-pink-500'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link 
              key={tool.name} 
              to={tool.path}
              className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all hover:border-indigo-200"
            >
              <div className={`w-12 h-12 ${tool.color} bg-opacity-10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className={`w-6 h-6 ${tool.color.replace('bg-', 'text-')}`} />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{tool.name}</h3>
              <p className="text-sm text-slate-500 mb-4 h-10">{tool.desc}</p>
              <div className="flex items-center text-indigo-600 text-sm font-medium group-hover:underline">
                Try Tool <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-6">Recent SEO Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="score" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4">Quick Tips</h3>
          <div className="space-y-4">
            {[
              "Optimize your meta descriptions to increase CTR.",
              "Use H2 and H3 tags to structure your content better.",
              "Internal linking helps Google understand your site structure.",
              "Compress images to improve page load speed.",
              "Focus on search intent matching for your target keywords."
            ].map((tip, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                <p className="text-sm text-slate-700 leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;