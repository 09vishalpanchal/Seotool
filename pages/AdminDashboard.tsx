import React, { useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { User } from '../types';
import { Users, DollarSign, ShieldAlert, CheckCircle } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(authService.getUsers());
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Admin Dashboard</h2>
           <p className="text-slate-500">Manage users and subscriptions.</p>
        </div>
        <div className="bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center text-sm font-medium">
          <ShieldAlert className="w-4 h-4 mr-2" />
          Administrator Area
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <span className="text-slate-500 font-medium">Total Users</span>
             <Users className="w-6 h-6 text-indigo-600" />
          </div>
          <span className="text-3xl font-bold text-slate-900">{users.length}</span>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <span className="text-slate-500 font-medium">Premium Users</span>
             <CheckCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <span className="text-3xl font-bold text-slate-900">
            {users.filter(u => u.subscription.plan !== 'free').length}
          </span>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <span className="text-slate-500 font-medium">Revenue (Simulated)</span>
             <DollarSign className="w-6 h-6 text-amber-600" />
          </div>
          <span className="text-3xl font-bold text-slate-900">
             ₹{users.reduce((acc, curr) => {
               if (curr.subscription.plan === 'monthly') return acc + 300;
               if (curr.subscription.plan === 'yearly') return acc + 1200;
               return acc;
             }, 0).toLocaleString()}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
          Registered Users
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Plan</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Audits Used</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{u.fullName}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${u.isAdmin ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {u.isAdmin ? 'Admin' : 'User'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-bold uppercase ${
                      u.subscription.plan === 'free' ? 'bg-slate-100 text-slate-500' : 
                      u.subscription.plan === 'monthly' ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {u.subscription.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 text-center">{u.usage.auditCount}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{new Date(u.subscription.startDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;