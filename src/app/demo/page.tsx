'use client';

import { useEffect, useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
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
  Download,
  BookOpen,
  Clock,
  Award,
  ChevronLeft
} from 'lucide-react';
import Link from 'next/link';

// بيانات وهمية احترافية للـ Demo
const demoProfile = {
  displayName: 'د. أحمد محمود',
  email: 'ahmed@example.com',
  username: 'dr-ahmed',
  profile: {
    bio: 'مدرس رياضيات بخبرة ١٥ سنة. متخصص في إعدادية وثانوي. حصص أونلاين وفي المكتب. نتائج مضمونة مع متابعة مستمرة.',
    subject: 'رياضيات',
    phone: '01234567890',
    whatsapp: '01234567890',
    location: 'القاهرة، مصر',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    cover: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=400&fit=crop',
    socialLinks: {
      youtube: 'https://youtube.com',
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      telegram: 'https://t.me',
    },
    features: ['حصص أونلاين', 'حصص في المكتب', 'مجموعات', 'متابعة يومية', 'مذكرات مجانية', 'اختبارات دورية'],
  },
  stats: {
    visitCount: 1247,
    rating: 4.9,
    reviewCount: 86,
  },
};

export default function DemoPage() {
  const qrRef = useRef<HTMLDivElement>(null);
  const [profileUrl, setProfileUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setProfileUrl(`${window.location.origin}/dr-ahmed`);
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
      downloadLink.download = `dr-ahmed-qrcode.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const profile = demoProfile;

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Banner Demo */}
      <div className="bg-blue-600 text-white py-3 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">DEMO</span>
            <span>ده مثال لبروفايل مدرس — سجل حسابك واعمل زيه!</span>
          </div>
          <Link 
            href="/register"
            className="text-sm bg-white text-blue-600 px-4 py-1.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-1"
          >
            إنشاء حساب
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* صورة الغلاف */}
      <div className="relative h-64 md:h-80">
        <img 
          src={profile.profile.cover} 
          alt="cover" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg">
          <Award className="w-5 h-5 text-yellow-500" />
          <span className="font-bold text-gray-900">مدرس مميز</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-20 relative">
        {/* الصورة الشخصية + البيانات */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg flex items-center justify-center overflow-hidden bg-blue-100">
              <img src={profile.profile.avatar} alt={profile.displayName} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-gray-900">{profile.displayName}</h1>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                  {profile.profile.subject}
                </span>
              </div>
              <p className="text-gray-600 mt-2 leading-relaxed">{profile.profile.bio}</p>
              
              <div className="flex flex-wrap gap-4 mt-4">
                <span className="flex items-center gap-1.5 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  {profile.profile.location}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-bold text-gray-900">{profile.stats.rating}</span>
                  ({profile.stats.reviewCount} تقييم)
                </span>
                <span className="flex items-center gap-1.5 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
                  <Globe className="w-4 h-4 text-green-500" />
                  {profile.stats.visitCount} زيارة
                </span>
                <span className="flex items-center gap-1.5 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
                  <Clock className="w-4 h-4 text-purple-500" />
                  ١٥ سنة خبرة
                </span>
              </div>
            </div>
          </div>

          {/* أزرار التواصل */}
          <div className="flex flex-wrap gap-3 mt-6">
            <a 
              href={`https://wa.me/${profile.profile.whatsapp.replace(/^0/, '+2')}`}
              target="_blank"
              className="flex-1 bg-green-500 text-white py-3.5 rounded-xl font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageCircle className="w-5 h-5" />
              واتساب
            </a>
            <a 
              href={`tel:${profile.profile.phone}`}
              className="flex-1 bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Phone className="w-5 h-5" />
              اتصال
            </a>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('تم نسخ الرابط!');
              }}
              className="px-5 py-3.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* روابط السوشيال */}
          <div className="flex gap-3 mt-5">
            <a href={profile.profile.socialLinks.youtube} target="_blank" className="flex-1 bg-red-50 text-red-600 py-3 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2 font-semibold">
              <Youtube className="w-5 h-5" />
              يوتيوب
            </a>
            <a href={profile.profile.socialLinks.facebook} target="_blank" className="flex-1 bg-blue-50 text-blue-600 py-3 rounded-xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-2 font-semibold">
              <Facebook className="w-5 h-5" />
              فيسبوك
            </a>
            <a href={profile.profile.socialLinks.instagram} target="_blank" className="flex-1 bg-pink-50 text-pink-600 py-3 rounded-xl hover:bg-pink-100 transition-colors flex items-center justify-center gap-2 font-semibold">
              <Instagram className="w-5 h-5" />
              إنستجرام
            </a>
            <a href={profile.profile.socialLinks.telegram} target="_blank" className="flex-1 bg-blue-50 text-blue-500 py-3 rounded-xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-2 font-semibold">
              <MessageCircle className="w-5 h-5" />
              تيليجرام
            </a>
          </div>
        </div>

        {/* المميزات */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            الخدمات
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {profile.profile.features.map((feature, i) => (
              <div key={i} className="bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 px-4 py-3 rounded-xl text-sm font-bold text-center border border-blue-200">
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* QR Code */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 text-center">QR Code</h2>
          <div className="flex flex-col items-center gap-4">
            <div ref={qrRef} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              {profileUrl && (
                <QRCodeSVG 
                  value={profileUrl}
                  size={200}
                  level="H"
                  includeMargin={true}
                  bgColor="#ffffff"
                  fgColor="#2563eb"
                />
              )}
            </div>
            <button
              onClick={handleDownloadQR}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              <Download className="w-5 h-5" />
              تحميل QR Code
            </button>
            <p className="text-sm text-gray-500 text-center">
              امسح الكود ده بموبايلك عشان تزور البروفايل
            </p>
          </div>
        </div>

        {/* نموذج الحجز */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">
          <h2 className="text-lg font-bold text-gray-900 mb-4">احجز مع {profile.displayName}</h2>
          <form className="space-y-4" onSubmit={(e) => {
            e.preventDefault();
            alert('💡 ده مثال فقط! سجل حسابك عشان تقدر تحجز فعلياً.');
          }}>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="اسمك"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="tel"
                placeholder="رقم التليفون"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>اختر نوع الحجز</option>
              <option>حصة أونلاين</option>
              <option>حصة في المكتبة</option>
              <option>مجموعة</option>
            </select>
            <input
              type="date"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="ملاحظات (اختياري)"
              rows={3}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              إرسال الطلب
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}