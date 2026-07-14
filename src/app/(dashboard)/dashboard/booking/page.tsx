'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getUserProfile, updateUserProfile } from '@/lib/firebase';
import { Calendar, ToggleLeft, ToggleRight, MessageCircle } from 'lucide-react';

export default function BookingManagementPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [settings, setSettings] = useState({
    isBookingOpen: true,
    bookingTitle: 'احجز استشارتك الآن',
    whatsappNumber: '',
    availableDays: [] as string[],
    availableTimes: [] as string[],
    sessionPrice: '',
  });

  const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];

  useEffect(() => {
    const loadSettings = async () => {
      if (!user?.uid) return;
      const result = await getUserProfile(user.uid);
      if (result.success) {
        const data = result.data;
if (!data) {
  setLoading(false);
  return;
}
setSettings({
          isBookingOpen: data.bookingSettings?.isBookingOpen ?? true,
          bookingTitle: data.bookingSettings?.bookingTitle || 'احجز استشارتك الآن',
          whatsappNumber: data.bookingSettings?.whatsappNumber || '',
          availableDays: data.bookingSettings?.availableDays || [],
          availableTimes: data.bookingSettings?.availableTimes || [],
          sessionPrice: data.bookingSettings?.sessionPrice || '',
        });
      }
      setLoading(false);
    };
    loadSettings();
  }, [user]);

  const handleSave = async () => {
    if (!user?.uid) return;
    setSaving(true);
    
    const result = await updateUserProfile(user.uid, {
      bookingSettings: settings,
    });

    setSaving(false);
    
    if (result.success) {
      alert('تم الحفظ بنجاح!');
    } else {
      alert('حدث خطأ أثناء الحفظ');
    }
  };

  const toggleDay = (day: string) => {
    setSettings(prev => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter(d => d !== day)
        : [...prev.availableDays, day]
    }));
  };

  const toggleTime = (time: string) => {
    setSettings(prev => ({
      ...prev,
      availableTimes: prev.availableTimes.includes(time)
        ? prev.availableTimes.filter(t => t !== time)
        : [...prev.availableTimes, time]
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto" dir="rtl">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">إدارة الحجز</h1>
      <p className="text-gray-500 mb-8">تحكم في إعدادات الحجز والمواعيد المتاحة</p>

      <div className="space-y-6">
        {/* حالة الحجز */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">حالة الحجز</h3>
              <p className="text-sm text-gray-500">فتح أو إغلاق نموذج الحجز للطلاب</p>
            </div>
            <button 
              onClick={() => setSettings(prev => ({ ...prev, isBookingOpen: !prev.isBookingOpen }))}
              className="flex items-center gap-2"
            >
              {settings.isBookingOpen ? (
                <ToggleRight className="w-14 h-8 text-blue-600" />
              ) : (
                <ToggleLeft className="w-14 h-8 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* عنوان الحجز */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-bold text-gray-900 text-lg mb-4">عنوان نموذج الحجز</h3>
          <input 
            type="text" 
            value={settings.bookingTitle}
            onChange={(e) => setSettings(prev => ({ ...prev, bookingTitle: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="مثال: احجز استشارتك الآن"
          />
        </div>

        {/* رقم الواتساب */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-green-500" />
            رقم الواتساب
          </h3>
          <input 
            type="tel" 
            value={settings.whatsappNumber}
            onChange={(e) => setSettings(prev => ({ ...prev, whatsappNumber: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="01234567890"
          />
          <p className="text-sm text-gray-500 mt-2">الطلاب هيتواصلوا معاك على الرقم ده بعد الحجز</p>
        </div>

        {/* الأيام المتاحة */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            الأيام المتاحة
          </h3>
          <div className="flex flex-wrap gap-2">
            {days.map(day => (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={`px-4 py-2 rounded-xl font-semibold transition-colors ${
                  settings.availableDays.includes(day)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* الساعات المتاحة */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-bold text-gray-900 text-lg mb-4">الساعات المتاحة</h3>
          <div className="flex flex-wrap gap-2">
            {times.map(time => (
              <button
                key={time}
                onClick={() => toggleTime(time)}
                className={`px-4 py-2 rounded-xl font-semibold transition-colors ${
                  settings.availableTimes.includes(time)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* سعر الحصة */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-bold text-gray-900 text-lg mb-4">سعر الحصة (اختياري)</h3>
          <div className="relative">
            <input 
              type="number" 
              value={settings.sessionPrice}
              onChange={(e) => setSettings(prev => ({ ...prev, sessionPrice: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="200"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">ج.م</span>
          </div>
        </div>

        {/* زر الحفظ */}
        <button 
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {saving ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
        </button>
      </div>
    </div>
  );
}