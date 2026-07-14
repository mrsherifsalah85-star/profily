'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Calendar, ClipboardList, Layers, Settings, LogOut, Menu, X } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const navItems = [
  { href: '/dashboard', label: 'الإحصائيات', icon: LayoutDashboard },
  { href: '/dashboard/booking', label: 'إدارة الحجز', icon: Calendar },
  { href: '/dashboard/orders', label: 'الطلبات', icon: ClipboardList },
  { href: '/dashboard/content', label: 'الأقسام', icon: Layers },
  { href: '/dashboard/profile', label: 'الإعدادات', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user: realUser, loading } = useAuth();
const user = realUser || { 
  uid: 'mock-user-123', 
  email: 'test@profily.com', 
  displayName: 'مدرس تجريبي' 
} as any;
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => { if (!loading && !user) router.push('/login'); }, [user, loading, router]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">جاري التحميل...</div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex" dir="rtl">
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed lg:static inset-y-0 right-0 w-72 bg-white border-l border-slate-200 z-50 transform transition-transform lg:transform-none ${sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-blue-600">Profily</h1>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2"><X size={24} /></button>
          </div>
          <div className="flex items-center gap-3 mb-8 p-3 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">{user.displayName?.charAt(0) || user.email?.charAt(0)}</div>
            <div>
              <p className="font-semibold text-sm">{user.displayName || 'المستخدم'}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${isActive ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                  <Icon size={20} /><span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <button onClick={() => signOut(auth).then(() => router.push('/login'))}
            className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition w-full mt-8">
            <LogOut size={20} /><span className="font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </aside>
      <main className="flex-1 min-w-0">
        <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
          <h1 className="text-xl font-bold text-blue-600">Profily</h1>
          <button onClick={() => setSidebarOpen(true)} className="p-2"><Menu size={24} /></button>
        </div>
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
