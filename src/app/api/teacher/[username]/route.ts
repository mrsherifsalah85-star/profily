import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { username: string } }) {
  try {
    // Rich mock data for demonstration
    const teacher = {
      id: 'mock-id-123',
      name: 'أحمد محمد',
      username: params.username,
      bio: 'مدرس لغة إنجليزية متخصص في إعداد الطلاب لامتحانات IELTS وTOEFL. خبرة 10 سنوات في التدريس. حاصل على شهادة CELTA من جامعة كامبريدج. أساعدك توصل لهدفك في أسرع وقت!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=400&fit=crop',
      phone: '201000000000',
      whatsappNumber: '201000000000',
      socialLinks: {
        whatsapp: '201000000000',
        telegram: 'ahmed_teacher',
        tiktok: '@ahmed_english',
        youtube: 'https://youtube.com/@ahmed_english',
        facebook: 'https://facebook.com/ahmed.english',
        instagram: 'https://instagram.com/ahmed_english',
      },
      isBookingOpen: true,
      bookingTitle: 'احجز استشارتك الآن 📚',
      bookingFormFields: [
        { id: '1', label: 'الاسم الكامل', type: 'text', required: true, placeholder: 'اكتب اسمك هنا', order: 1 },
        { id: '2', label: 'رقم التليفون', type: 'text', required: true, placeholder: 'مثال: 01012345678', order: 2 },
        { id: '3', label: 'نوع الحجز', type: 'select', required: true, options: ['استشارة فردية', 'مجموعة', 'كورس كامل', 'محاضرة واحدة'], order: 3 },
        { id: '4', label: 'الموضوع / المستوى', type: 'textarea', required: true, placeholder: 'اكتب موضوعك أو مستواك الحالي', order: 4 },
        { id: '5', label: 'التاريخ المفضل', type: 'date', required: false, order: 5 },
      ],
      autoReplyMessage: 'شكراً لتواصلك! سنتواصل معك في أقرب وقت.',
      sections: [
        {
          id: 'sec1',
          title: '🎬 فيديوهات شرح',
          type: 'youtube',
          content: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          isActive: true,
          order: 1,
        },
        {
          id: 'sec2',
          title: '📸 معرض الصور',
          type: 'image',
          content: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800',
          isActive: true,
          order: 2,
        },
        {
          id: 'sec3',
          title: '✨ لماذا تختارني؟',
          type: 'text',
          content: `• خبرة 10 سنوات في تدريس اللغة الإنجليزية
• شهادة CELTA معتمدة من جامعة كامبريدج
• أكثر من 500 طالب نجحوا بامتياز
• منهج مخصص لكل طالب حسب احتياجاته
• متابعة مستمرة بعد انتهاء الكورس
• أسعار منافسة وجودة عالية`,
          isActive: true,
          order: 3,
        },
        {
          id: 'sec4',
          title: '📍 أماكن التواجد',
          type: 'text',
          content: 'المعادي - القاهرة\nمتاح أيضاً أونلاين عبر Zoom',
          isActive: true,
          order: 4,
        },
      ],
      theme: 'default',
      visitCount: 1250,
    };

    return NextResponse.json(teacher);
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
