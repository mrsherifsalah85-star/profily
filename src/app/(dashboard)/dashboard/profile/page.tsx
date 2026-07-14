'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getUserProfile, updateUserProfile } from '@/lib/firebase';
import { 
  User, 
  Camera, 
  Link2, 
  MapPin, 
  Phone, 
  Mail,
  Save,
  CheckCircle
} from 'lucide-react';

export default function ProfileSettings() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  
  const [formData, setFormData] = useState({
    displayName: '',
    bio: '',
    subject: '',
    phone: '',
    whatsapp: '',
    location: '',
    avatar: '',
    cover: '',
    youtube: '',
    facebook: '',
    instagram: '',
    telegram: '',
    features: [] as string[],
  });

  const [newFeature, setNewFeature] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      if (user?.uid) {
        const result = await getUserProfile(user.uid);
        if (result.success) {
          const data = result.data;
          setFormData({
            displayName: data.displayName || '',
            bio: data.profile?.bio || '',
            subject: data.profile?.subject || '',
            phone: data.profile?.phone || '',
            whatsapp: data.profile?.whatsapp || '',
            location: data.profile?.location || '',
            avatar: data.profile?.avatar || '',
            cover: data.profile?.cover || '',
            youtube: data.profile?.socialLinks?.youtube || '',
            facebook: data.profile?.socialLinks?.facebook || '',
            instagram: data.profile?.socialLinks?.instagram || '',
            telegram: data.profile?.socialLinks?.telegram || '',
            features: data.profile?.features || [],
          });
        }
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    setSaved(false);
  };

  const addFeature = () => {
    if (newFeature.trim() && !formData.features.includes(newFeature.trim())) {
      setFormData({
        ...formData,
        features: [...formData.features, newFeature.trim()],
      });
      setNewFeature('');
      setSaved(false);
    }
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    });
    setSaved(false);
  };

  const handleSave = async () => {
    if (!user?.uid) return;
    
    setSaving(true);
    
    const result = await updateUserProfile(user.uid, {
      displayName: formData.displayName,
      profile: {
        bio: formData.bio,
        subject: formData.subject,
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        location: formData.location,
        avatar: formData.avatar,
        cover: formData.cover,
        socialLinks: {
          youtube: formData.youtube,
          facebook: formData.facebook,
          instagram: formData.instagram,
          telegram: formData.telegram,
        },
        features: formData.features,
      },
    });

    setSaving(false);
    
    if (result.success) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } else {
      alert('حدث خطأ أثناء الحفظ');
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
    <div className="p-6 max-w-4xl mx-auto" dir="rtl">
      {/* الهيدر */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إعدادات البروفايل</h1>
          <p className="text-gray-500 mt-1">عدّل بياناتك الشخصية</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
            saved 
              ? 'bg-green-500 text-white' 
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {saved ? (
            <>
              <CheckCircle className="w-5 h-5" />
              تم الحفظ
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
            </>
          )}
        </button>
      </div>

      <div className="space-y-6">
        {/* البيانات الأساسية */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            البيانات الأساسية
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) => handleChange('displayName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="أحمد محمد"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">المادة</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="رياضيات"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">نبذة عنك</label>
            <textarea
              value={formData.bio}
              onChange={(e) => handleChange('bio', e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="اكتب نبذة قصيرة عنك..."
            />
          </div>
        </div>

        {/* الصور */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Camera className="w-5 h-5 text-blue-600" />
            الصور
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رابط الصورة الشخصية</label>
              <input
                type="url"
                value={formData.avatar}
                onChange={(e) => handleChange('avatar', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://example.com/avatar.jpg"
              />
              {formData.avatar && (
                <div className="mt-2 w-20 h-20 rounded-full overflow-hidden bg-gray-100">
                  <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رابط صورة الغلاف</label>
              <input
                type="url"
                value={formData.cover}
                onChange={(e) => handleChange('cover', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://example.com/cover.jpg"
              />
              {formData.cover && (
                <div className="mt-2 w-full h-20 rounded-xl overflow-hidden bg-gray-100">
                  <img src={formData.cover} alt="Cover" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* التواصل */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5 text-blue-600" />
            بيانات التواصل
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رقم التليفون</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="01234567890"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">واتساب</label>
              <input
                type="tel"
                value={formData.whatsapp}
                onChange={(e) => handleChange('whatsapp', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="01234567890"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الموقع</label>
              <div className="relative">
                <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="w-full pr-10 pl-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="القاهرة، مصر"
                />
              </div>
            </div>
          </div>
        </div>

        {/* روابط السوشيال */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Link2 className="w-5 h-5 text-blue-600" />
            روابط السوشيال
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">يوتيوب</label>
              <input
                type="url"
                value={formData.youtube}
                onChange={(e) => handleChange('youtube', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://youtube.com/@channel"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">فيسبوك</label>
              <input
                type="url"
                value={formData.facebook}
                onChange={(e) => handleChange('facebook', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://facebook.com/profile"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">إنستجرام</label>
              <input
                type="url"
                value={formData.instagram}
                onChange={(e) => handleChange('instagram', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://instagram.com/profile"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">تيليجرام</label>
              <input
                type="url"
                value={formData.telegram}
                onChange={(e) => handleChange('telegram', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://t.me/username"
              />
            </div>
          </div>
        </div>

        {/* المميزات */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">المميزات</h2>
          
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addFeature()}
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="أضف ميزة (مثال: حصص أونلاين)"
            />
            <button
              onClick={addFeature}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              إضافة
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {formData.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg"
              >
                {feature}
                <button
                  onClick={() => removeFeature(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}