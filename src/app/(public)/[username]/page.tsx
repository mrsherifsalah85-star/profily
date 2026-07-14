'use client';

import { createOrder, getProfileByUsername } from '@/lib/firebase';
import { Download } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import { 
  Phone, 
  MapPin, 
  Star, 
  Share2, 
  Youtube,
  MessageCircle,
  Globe,
  Instagram,
  Facebook,
  User,
  Calendar,
  CheckCircle,
} from 'lucide-react';

interface TeacherProfile {
  uid: string;
  displayName: string;
  email: string;
  username: string;
  profile: {
    bio: string;
    subject: string;
    phone: string;
    whatsapp: string;
    location: string;
    avatar: string;
    cover: string;
    socialLinks: {
      youtube?: string;
      facebook?: string;
      instagram?: string;
      telegram?: string;
      website?: string;
    };
    features: string[];
  };
  stats: {
    visitCount: number;
    rating: number;
    reviewCount: number;
  };
}

// ==================== Booking Form Component ====================

function BookingForm({ teacherUid, teacherUsername }: { teacherUid: string; teacherUsername: string }) {
  const [formData, setFormData] = useState({
    studentName: '',
    studentPhone: '',
    bookingType: '',
    bookingDate: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.studentPhone || !formData.bookingType || !formData.bookingDate) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    setSubmitting(true);
    const result = await createOrder({
      teacherUid,
      teacherUsername,
      studentName: formData.studentName,
      studentPhone: formData.studentPhone,
      bookingType: formData.bookingType,
      bookingDate: formData.bookingDate,
      notes: formData.notes,
    });
    setSubmitting(false);

    if (result.success) {
      setSubmitted(true);
      setFormData({ studentName: '', studentPhone: '', bookingType: '', bookingDate: '', notes: '' });
    } else {
      alert('حدث خطأ أثناء إرسال الحجز');
    }
  };

  if (submitted) {
    return (
      <div className='text-center py-8'>
        <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4'>
          <CheckCircle className='w-8 h-8 text-green-600' />
        </div>
        <h3 className='text-xl font-bold text-gray-900 mb-2'>تم إرسال الحجز بنجاح!</h3>
        <p className='text-gray-500'>سيتواصل معك المدرس قريباً</p>
        <button 
          onClick={() => setSubmitted(false)}
          className='mt-4 text-blue-600 font-semibold hover:underline'
        >
          حجز جديد
        </button>
      </div>
    );
  }

  return (
    <form className='space-y-4' onSubmit={handleSubmit}>
      <div className='grid md:grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>الاسم *</label>
          <input
            type='text'
            value={formData.studentName}
            onChange={(e) => setFormData({...formData, studentName: e.target.value})}
            placeholder='اسمك الكامل'
            required
            className='w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>رقم التليفون *</label>
          <input
            type='tel'
            value={formData.studentPhone}
            onChange={(e) => setFormData({...formData, studentPhone: e.target.value})}
            placeholder='01234567890'
            required
            className='w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
      </div>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>نوع الحجز *</label>
        <select 
          value={formData.bookingType}
          onChange={(e) => setFormData({...formData, bookingType: e.target.value})}
          required
          className='w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500'
        >
          <option value=''>اختر نوع الحجز</option>
          <option value='online'>حصة أونلاين</option>
          <option value='offline'>حصة في المكتب</option>
          <option value='group'>مجموعة</option>
        </select>
      </div>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>التاريخ المفضل *</label>
        <input
          type='date'
          value={formData.bookingDate}
          onChange={(e) => setFormData({...formData, bookingDate: e.target.value})}
          required
          className='w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
      </div>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>ملاحظات (اختياري)</label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
          placeholder='أي ملاحظات خاصة...'
          rows={3}
          className='w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none'
        />
      </div>
      <button
        type='submit'
        disabled={submitting}
        className='w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50'
      >
        {submitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
      </button>
    </form>
  );
}

// ==================== Main Component ====================

export default function PublicProfile() {
  const params = useParams();
  const username = params.username as string;
  const qrRef = useRef<HTMLDivElement>(null);
  
  const [profile, setProfile] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [profileUrl, setProfileUrl] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      const result = await getProfileByUsername(username);
      if (result.success) {
        setProfile(result.data as TeacherProfile);
      } else {
        setError('الصفحة مش موجودة');
      }
      setLoading(false);
    };
    loadProfile();
  }, [username]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setProfileUrl(window.location.href);
    }
  }, []);

  const handleDownloadQR = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `${username}-qrcode.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <div className='w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin' />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className='min-h-screen flex items-center justify-center' dir='rtl'>
        <div className='text-center'>
          <h1 className='text-2xl font-bold text-gray-900 mb-2'>الصفحة مش موجودة</h1>
       <p className='text-gray-500'>المستخدم &quot;{username}&quot; مش متسجل عندنا</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50' dir='rtl'>
      {/* صورة الغلاف */}
      <div className='relative h-64 md:h-80'>
        <img 
          src={profile.profile?.cover || 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=400&fit=crop'} 
          alt='cover' 
          className='w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent' />
      </div>

      <div className='max-w-4xl mx-auto px-4 -mt-20 relative'>
        {/* الصورة الشخصية + البيانات */}
        <div className='bg-white rounded-2xl shadow-lg p-6 mb-6'>
          <div className='flex flex-col md:flex-row items-start gap-6'>
            <div className='w-32 h-32 bg-blue-100 rounded-full border-4 border-white shadow-lg flex items-center justify-center overflow-hidden'>
              {profile.profile?.avatar ? (
                <img src={profile.profile.avatar} alt={profile.displayName} className='w-full h-full object-cover' />
              ) : (
                <User className='w-16 h-16 text-blue-600' />
              )}
            </div>
            <div className='flex-1'>
              <h1 className='text-2xl font-bold text-gray-900'>{profile.displayName}</h1>
              <p className='text-blue-600 font-medium'>{profile.profile?.subject || 'مدرس'}</p>
              <p className='text-gray-600 mt-2'>{profile.profile?.bio || 'لا يوجد وصف'}</p>
              
              <div className='flex flex-wrap gap-4 mt-4'>
                {profile.profile?.location && (
                  <span className='flex items-center gap-1 text-sm text-gray-500'>
                    <MapPin className='w-4 h-4' />
                    {profile.profile.location}
                  </span>
                )}
                <span className='flex items-center gap-1 text-sm text-gray-500'>
                  <Star className='w-4 h-4 text-yellow-500' />
                  {profile.stats?.rating || 0} ({profile.stats?.reviewCount || 0} تقييم)
                </span>
                <span className='flex items-center gap-1 text-sm text-gray-500'>
                  <Globe className='w-4 h-4' />
                  {profile.stats?.visitCount || 0} زيارة
                </span>
              </div>
            </div>
          </div>

          {/* أزرار التواصل */}
          <div className='flex flex-wrap gap-3 mt-6'>
            {profile.profile?.whatsapp && (
              <a 
                href={`https://wa.me/${profile.profile.whatsapp.replace(/^0/, '+2')}`}
                target='_blank'
                className='flex-1 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2'
              >
                <MessageCircle className='w-5 h-5' />
                واتساب
              </a>
            )}
            {profile.profile?.phone && (
              <a 
                href={`tel:${profile.profile.phone}`}
                className='flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2'
              >
                <Phone className='w-5 h-5' />
                اتصال
              </a>
            )}
            <button 
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: profile.displayName,
                    url: window.location.href,
                  });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('تم نسخ الرابط!');
                }
              }}
              className='px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors'
            >
              <Share2 className='w-5 h-5' />
            </button>
          </div>

          {/* روابط السوشيال */}
          {profile.profile?.socialLinks && (
            <div className='flex gap-3 mt-4'>
              {profile.profile.socialLinks.youtube && (
                <a href={profile.profile.socialLinks.youtube} target='_blank' className='p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors'>
                  <Youtube className='w-5 h-5' />
                </a>
              )}
              {profile.profile.socialLinks.facebook && (
                <a href={profile.profile.socialLinks.facebook} target='_blank' className='p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors'>
                  <Facebook className='w-5 h-5' />
                </a>
              )}
              {profile.profile.socialLinks.instagram && (
                <a href={profile.profile.socialLinks.instagram} target='_blank' className='p-2 bg-pink-50 text-pink-600 rounded-lg hover:bg-pink-100 transition-colors'>
                  <Instagram className='w-5 h-5' />
                </a>
              )}
              {profile.profile.socialLinks.telegram && (
                <a href={profile.profile.socialLinks.telegram} target='_blank' className='p-2 bg-blue-50 text-blue-500 rounded-lg hover:bg-blue-100 transition-colors'>
                  <MessageCircle className='w-5 h-5' />
                </a>
              )}
            </div>
          )}
        </div>

        {/* QR Code */}
        <div className='bg-white rounded-2xl shadow-lg p-6 mb-6'>
          <h2 className='text-lg font-bold text-gray-900 mb-4 text-center'>QR Code</h2>
          <div className='flex flex-col items-center gap-4'>
            <div ref={qrRef} className='bg-white p-4 rounded-xl shadow-sm border border-gray-100'>
              {profileUrl && (
                <QRCodeSVG 
                  value={profileUrl}
                  size={200}
                  level='H'
                  includeMargin={true}
                  bgColor='#ffffff'
                  fgColor='#2563eb'
                />
              )}
            </div>
            <button
              onClick={handleDownloadQR}
              className='flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors'
            >
              <Download className='w-5 h-5' />
              تحميل QR Code
            </button>
            <p className='text-sm text-gray-500 text-center'>
              امسح الكود ده بموبايلك عشان تزور البروفايل
            </p>
          </div>
        </div>

        {/* المميزات */}
        {profile.profile?.features && profile.profile.features.length > 0 && (
          <div className='bg-white rounded-2xl shadow-lg p-6 mb-6'>
            <h2 className='text-lg font-bold text-gray-900 mb-4'>مميزات</h2>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-3'>
              {profile.profile.features.map((feature, i) => (
                <div key={i} className='bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium text-center'>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* نموذج الحجز */}
        <div className='bg-white rounded-2xl shadow-lg p-6 mb-12'>
          <h2 className='text-lg font-bold text-gray-900 mb-4 flex items-center gap-2'>
            <Calendar className='w-5 h-5 text-blue-600' />
            احجز مع {profile.displayName}
          </h2>
          <BookingForm teacherUid={profile.uid} teacherUsername={username} />
        </div>
      </div>
    </div>
  );
}