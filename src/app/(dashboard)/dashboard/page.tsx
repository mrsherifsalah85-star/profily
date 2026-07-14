'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, cancelled: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/dashboard/stats?teacherId=${user.uid}`)
      .then((r) => r.json())
      .then((d) => { setStats(d.stats || {total:0,pending:0,confirmed:0,cancelled:0}); setRecentOrders(d.recentOrders || []); });
  }, [user]);

  const cards = [
    { label: 'إجمالي الحجوزات', value: stats.total, icon: Calendar, color: 'bg-blue-500' },
    { label: 'المعلقة', value: stats.pending, icon: Clock, color: 'bg-yellow-500' },
    { label: 'المؤكدة', value: stats.confirmed, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'الملغاة', value: stats.cancelled, icon: XCircle, color: 'bg-red-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">لوحة التحكم</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <div className={`w-12 h-12 ${c.color} rounded-lg flex items-center justify-center text-white mb-4`}><Icon size={24} /></div>
              <p className="text-3xl font-bold text-slate-800">{c.value}</p>
              <p className="text-sm text-slate-500 mt-1">{c.label}</p>
            </div>
          );
        })}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">آخر الطلبات</h2>
          <a href="/dashboard/orders" className="text-blue-600 hover:underline text-sm">عرض الكل</a>
        </div>
        <div className="divide-y divide-slate-100">
          {recentOrders.length === 0 ? (
            <p className="p-6 text-center text-slate-400">لا توجد طلبات بعد</p>
          ) : (
            recentOrders.map((o) => (
              <div key={o.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                <div>
                  <p className="font-semibold text-slate-800">{o.customerName}</p>
                  <p className="text-sm text-slate-400">{o.subject}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  o.status === 'new' ? 'bg-blue-100 text-blue-700' :
                  o.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                  o.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {o.status === 'new' ? 'جديد' : o.status === 'confirmed' ? 'مؤكد' : o.status === 'cancelled' ? 'ملغي' : 'معلق'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
