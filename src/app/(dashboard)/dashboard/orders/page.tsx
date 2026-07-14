'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getOrdersByTeacher, getUserProfile, updateOrderStatus } from '@/lib/firebase';
import { 
  Calendar, 
  Phone, 
  User, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
} from 'lucide-react';

interface Order {
  id: string;
  studentName: string;
  studentPhone: string;
  bookingType: string;
  bookingDate: string;
  notes: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: any;
}

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

  useEffect(() => {
    const loadOrders = async () => {
      if (!user?.uid) return;
      
      const profileResult = await getUserProfile(user.uid);
if (profileResult.success && profileResult.data) {
  const uid = profileResult.data.uid;
  if (uid) {
    const result = await getOrdersByTeacher(uid);
        if (result.success) {
          setOrders(result.orders as Order[]);
        }
      }
      setLoading(false);
    };
    loadOrders();
  }, [user]);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    const result = await updateOrderStatus(orderId, newStatus);
    if (result.success) {
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus as any } : o));
    }
  };

  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold"><AlertCircle className="w-4 h-4" /> قيد الانتظار</span>;
      case 'confirmed':
        return <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold"><CheckCircle className="w-4 h-4" /> مؤكد</span>;
      case 'cancelled':
        return <span className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold"><XCircle className="w-4 h-4" /> ملغي</span>;
      default:
        return null;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'online': return 'حصة أونلاين';
      case 'offline': return 'حصة في المكتب';
      case 'group': return 'مجموعة';
      default: return type;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto" dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">الحجوزات</h1>
          <p className="text-gray-500 mt-1">إدارة طلبات الحجز من الطلاب</p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-xl shadow-sm border border-gray-200 p-1">
          {(['all', 'pending', 'confirmed', 'cancelled'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                filter === f ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {f === 'all' ? 'الكل' : f === 'pending' ? 'قيد الانتظار' : f === 'confirmed' ? 'مؤكد' : 'ملغي'}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد حجوزات</h3>
          <p className="text-gray-500">سيظهر هنا طلبات الحجز من الطلاب</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{order.studentName}</h3>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Phone className="w-3.5 h-3.5" />
                        {order.studentPhone}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 mt-3">
                    <span className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                      <Calendar className="w-4 h-4" />
                      {getTypeLabel(order.bookingType)}
                    </span>
                    <span className="flex items-center gap-1 bg-gray-50 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      {order.bookingDate}
                    </span>
                    {getStatusBadge(order.status)}
                  </div>

                  {order.notes && (
                    <p className="mt-3 text-gray-600 text-sm bg-gray-50 p-3 rounded-lg">
                      {order.notes}
                    </p>
                  )}
                </div>

                {order.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatusChange(order.id, 'confirmed')}
                      className="px-5 py-2.5 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
                    >
                      تأكيد
                    </button>
                    <button
                      onClick={() => handleStatusChange(order.id, 'cancelled')}
                      className="px-5 py-2.5 bg-red-100 text-red-600 rounded-xl font-semibold hover:bg-red-200 transition-colors"
                    >
                      رفض
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}