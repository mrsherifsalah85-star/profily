import Link from 'next/link';
import { 
  QrCode, 
  Share2, 
  Calendar, 
  Shield, 
  ArrowLeft,
  Users,
  Star,
  Zap
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navbar */}
      <nav className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Profily</span>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              تسجيل الدخول
            </Link>
            <Link 
              href="/register" 
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              إنشاء حساب
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            بروفايلك الرقمي<br />
            <span className="text-blue-600">في QR Code واحد</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
            أنشئ بروفايل احترافي للتدريس الخصوصي. شارك بياناتك، وسائل التواصل، 
            ونظام الحجوزات — كل ده في رابط واحد.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/register"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              إنشاء بروفايل مجاناً
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <Link 
              href="/demo"
              className="bg-gray-100 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-200 transition-colors"
            >
              شوف مثال
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            كل اللي محتاجه في مكان واحد
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<QrCode className="w-8 h-8 text-blue-600" />}
              title="QR Code ذكي"
              description="كل مدرس ياخد QR Code خاص بيه. الطلاب يمسحوه ويوصلوه على طول."
            />
            <FeatureCard 
              icon={<Share2 className="w-8 h-8 text-green-600" />}
              title="شارك بسهولة"
              description="شارك بروفايلك على واتساب، فيسبوك، أو أي مكان — رابط واحد يكفي."
            />
            <FeatureCard 
              icon={<Calendar className="w-8 h-8 text-purple-600" />}
              title="نظام حجوزات"
              description="الطلاب يحجزوا حصصهم مباشرة من بروفايلك. تنبيهات فورية."
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-red-600" />}
              title="آمن وموثوق"
              description="بياناتك محمية. نظام تقييم للمدرسين والطلاب."
            />
            <FeatureCard 
              icon={<Users className="w-8 h-8 text-orange-600" />}
              title="إدارة الطلاب"
              description="تابع حجوزاتك، طلابك، وإحصائياتك من Dashboard واحد."
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-yellow-600" />}
              title="سريع وسهل"
              description="سجل في دقيقتين. مفيش تعقيد، مفيش كود — ابدأ فوراً."
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            <Stat number="+500" label="مدرس" />
            <Stat number="+10K" label="زيارة" />
            <Stat number="+2K" label="حجز" />
          </div>
        </div>
      </section>

           {/* CTA */}
      <section className="py-20 bg-blue-600 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            جاهز تبدأ؟
          </h2>
          <p className="text-blue-100 text-xl mb-10">
            انضم لـ 500+ مدرس بيستخدمو Profily كل يوم
          </p>
          <Link 
            href="/register"
            className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors inline-block"
          >
            إنشاء حساب مجاناً
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <QrCode className="w-6 h-6 text-blue-500" />
            <span className="text-white font-bold">Profily</span>
          </div>
          <p>© 2025 Profily. كل الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-4xl font-bold text-blue-600 mb-2">{number}</div>
      <div className="text-gray-500">{label}</div>
    </div>
  );
}