import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Check, Star, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Pricing: React.FC = () => {
  const { upgradePlan, user } = useAuth();
  const navigate = useNavigate();

  const handleSubscribe = async (plan: 'monthly' | 'yearly') => {
    if (!user) {
      navigate('/login');
      return;
    }
    await upgradePlan(plan);
    navigate('/'); // Go to dashboard
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Choose Your Plan</h2>
        <p className="text-xl text-slate-500">Unlock the full power of SEO Nexus with our premium packages.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {/* Free Plan */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative">
           <h3 className="text-xl font-bold text-slate-900">Free Trial</h3>
           <div className="my-6">
             <span className="text-4xl font-extrabold text-slate-900">₹0</span>
             <span className="text-slate-500"> / forever</span>
           </div>
           <p className="text-slate-500 mb-8 text-sm">Perfect for testing the waters.</p>
           
           <ul className="space-y-4 mb-8">
             <li className="flex items-center text-slate-700">
               <Check className="w-5 h-5 text-emerald-500 mr-2" />
               1 Website SEO Audit
             </li>
             <li className="flex items-center text-slate-400">
               <Check className="w-5 h-5 text-slate-300 mr-2" />
               Keyword Research
             </li>
             <li className="flex items-center text-slate-400">
               <Check className="w-5 h-5 text-slate-300 mr-2" />
               AI Content Detector
             </li>
             <li className="flex items-center text-slate-400">
               <Check className="w-5 h-5 text-slate-300 mr-2" />
               Unlimited Reports
             </li>
           </ul>
           
           <button 
             disabled={true}
             className="w-full py-3 rounded-xl border border-slate-200 font-bold text-slate-400 bg-slate-50 cursor-not-allowed"
           >
             Current Plan
           </button>
        </div>

        {/* Monthly Plan */}
        <div className="bg-white rounded-2xl p-8 border-2 border-indigo-600 shadow-xl relative transform md:-translate-y-4">
           <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-lg">POPULAR</div>
           <h3 className="text-xl font-bold text-slate-900 flex items-center">
             Monthly Pro <Zap className="w-4 h-4 text-amber-500 ml-2 fill-current" />
           </h3>
           <div className="my-6">
             <span className="text-5xl font-extrabold text-slate-900">₹300</span>
             <span className="text-slate-500"> / month</span>
           </div>
           <p className="text-slate-500 mb-8 text-sm">For growing agencies and freelancers.</p>
           
           <ul className="space-y-4 mb-8">
             <li className="flex items-center text-slate-700">
               <Check className="w-5 h-5 text-indigo-500 mr-2" />
               Unlimited SEO Audits
             </li>
             <li className="flex items-center text-slate-700">
               <Check className="w-5 h-5 text-indigo-500 mr-2" />
               Unlimited Keyword Research
             </li>
             <li className="flex items-center text-slate-700">
               <Check className="w-5 h-5 text-indigo-500 mr-2" />
               AI Content Detector & Humanizer
             </li>
             <li className="flex items-center text-slate-700">
               <Check className="w-5 h-5 text-indigo-500 mr-2" />
               Advanced Content Ideas
             </li>
           </ul>
           
           <button 
             onClick={() => handleSubscribe('monthly')}
             className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors shadow-lg shadow-indigo-200"
           >
             {user?.subscription.plan === 'monthly' ? 'Current Plan' : 'Subscribe Monthly'}
           </button>
        </div>

        {/* Yearly Plan */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative">
           <h3 className="text-xl font-bold text-slate-900">Yearly Elite</h3>
           <div className="my-6">
             <span className="text-4xl font-extrabold text-slate-900">₹1,200</span>
             <span className="text-slate-500"> / year</span>
           </div>
           <p className="text-slate-500 mb-8 text-sm">Best value for serious businesses.</p>
           
           <ul className="space-y-4 mb-8">
             <li className="flex items-center text-slate-700">
               <Check className="w-5 h-5 text-emerald-500 mr-2" />
               Everything in Monthly
             </li>
             <li className="flex items-center text-slate-700">
               <Check className="w-5 h-5 text-emerald-500 mr-2" />
               Save ₹2,400 per year
             </li>
             <li className="flex items-center text-slate-700">
               <Check className="w-5 h-5 text-emerald-500 mr-2" />
               Priority Support
             </li>
           </ul>
           
           <button 
             onClick={() => handleSubscribe('yearly')}
             className="w-full py-3 rounded-xl border border-slate-900 hover:bg-slate-900 hover:text-white text-slate-900 font-bold transition-colors"
           >
              {user?.subscription.plan === 'yearly' ? 'Current Plan' : 'Subscribe Yearly'}
           </button>
        </div>

      </div>
    </div>
  );
};

export default Pricing;