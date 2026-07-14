'use client';

import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  GripVertical, 
  Plus, 
  Trash2, 
  Eye, 
  EyeOff, 
  Type, 
  Link, 
  Youtube, 
  Image as ImageIcon,
  Save,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

// أنواع الأقسام
type SectionType = 'text' | 'link' | 'youtube' | 'image';

interface Section {
  id: string;
  type: SectionType;
  title: string;
  content: string;
  isVisible: boolean;
}

// أيقونة حسب النوع
const sectionIcons = {
  text: Type,
  link: Link,
  youtube: Youtube,
  image: ImageIcon,
};

// أسماء الأنواع بالعربي
const sectionNames = {
  text: 'نص',
  link: 'رابط',
  youtube: 'يوتيوب',
  image: 'صورة',
};

// ألوان الأنواع
const sectionColors = {
  text: 'bg-blue-100 text-blue-700',
  link: 'bg-green-100 text-green-700',
  youtube: 'bg-red-100 text-red-700',
  image: 'bg-purple-100 text-purple-700',
};

// الكومبوننت اللي بيمثل كل قسم (قابل للسحب)
function SortableSection({ 
  section, 
  onToggle, 
  onDelete, 
  onEdit 
}: { 
  section: Section; 
  onToggle: (id: string) => void; 
  onDelete: (id: string) => void;
  onEdit: (id: string, field: string, value: string) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
  };

  const Icon = sectionIcons[section.type];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-xl border-2 p-4 transition-all ${
        isDragging 
          ? 'border-blue-500 shadow-xl rotate-2 scale-105' 
          : 'border-gray-200 shadow-sm hover:shadow-md'
      } ${!section.isVisible ? 'opacity-60' : ''}`}
    >
      <div className="flex items-start gap-3">
        {/* زرار السحب */}
        <button
          {...attributes}
          {...listeners}
          className="mt-1 p-2 hover:bg-gray-100 rounded-lg cursor-grab active:cursor-grabbing transition-colors"
          title="اسحب للترتيب"
        >
          <GripVertical className="w-5 h-5 text-gray-400" />
        </button>

        {/* المحتوى */}
        <div className="flex-1 space-y-3">
          {/* الهيدر */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${sectionColors[section.type]}`}>
                <Icon className="w-4 h-4" />
                {sectionNames[section.type]}
              </span>
              {!section.isVisible && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  مخفي
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-1">
              <button
                onClick={() => onToggle(section.id)}
                className={`p-2 rounded-lg transition-colors ${
                  section.isVisible 
                    ? 'text-green-600 hover:bg-green-50' 
                    : 'text-gray-400 hover:bg-gray-100'
                }`}
                title={section.isVisible ? 'إخفاء' : 'إظهار'}
              >
                {section.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
              <button
                onClick={() => onDelete(section.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="حذف"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* العنوان */}
          <input
            type="text"
            value={section.title}
            onChange={(e) => onEdit(section.id, 'title', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="عنوان القسم..."
          />

          {/* المحتوى حسب النوع */}
          {section.type === 'text' && (
            <textarea
              value={section.content}
              onChange={(e) => onEdit(section.id, 'content', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="اكتب النص هنا..."
            />
          )}

          {section.type === 'link' && (
            <input
              type="url"
              value={section.content}
              onChange={(e) => onEdit(section.id, 'content', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com"
            />
          )}

          {section.type === 'youtube' && (
            <input
              type="text"
              value={section.content}
              onChange={(e) => onEdit(section.id, 'content', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="رابط فيديو يوتيوب أو ID"
            />
          )}

          {section.type === 'image' && (
            <div className="space-y-2">
              <input
                type="url"
                value={section.content}
                onChange={(e) => onEdit(section.id, 'content', e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="رابط الصورة..."
              />
              {section.content && (
                <div className="relative w-full h-32 rounded-lg overflow-hidden bg-gray-100">
                  <img 
                    src={section.content} 
                    alt={section.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=صورة+غير+متوفرة';
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// الصفحة الرئيسية
export default function ContentManager() {
  const [sections, setSections] = useState<Section[]>([
    {
      id: '1',
      type: 'text',
      title: 'نبذة عني',
      content: 'أنا مدرس متخصص في تدريس الرياضيات منذ 10 سنوات...',
      isVisible: true,
    },
    {
      id: '2',
      type: 'youtube',
      title: 'آخر فيديوهاتي',
      content: 'dQw4w9WgXcQ',
      isVisible: true,
    },
    {
      id: '3',
      type: 'link',
      title: 'قناتي على يوتيوب',
      content: 'https://youtube.com/channel/...',
      isVisible: true,
    },
    {
      id: '4',
      type: 'image',
      title: 'شهادتي',
      content: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400',
      isVisible: false,
    },
  ]);

  const [saved, setSaved] = useState(false);

  // إعدادات الـ Sensors للسحب
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // لازم يتحرك 8 بكسل عشان يبدأ السحب
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // لما يخلص السحب
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setSections((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
      setSaved(false);
    }
  };

  // إضافة قسم جديد
  const addSection = (type: SectionType) => {
    const newSection: Section = {
      id: Date.now().toString(),
      type,
      title: '',
      content: '',
      isVisible: true,
    };
    setSections([...sections, newSection]);
    setSaved(false);
  };

  // تعديل قسم
  const editSection = (id: string, field: string, value: string) => {
    setSections(sections.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
    setSaved(false);
  };

  // تبديل الظهور
  const toggleVisibility = (id: string) => {
    setSections(sections.map(s => 
      s.id === id ? { ...s, isVisible: !s.isVisible } : s
    ));
    setSaved(false);
  };

  // حذف قسم
  const deleteSection = (id: string) => {
    if (confirm('متأكد إنك عايز تحذف القسم ده؟')) {
      setSections(sections.filter(s => s.id !== id));
      setSaved(false);
    }
  };

  // حفظ الترتيب
  const handleSave = () => {
    // هنا هنبعت للـ API
    console.log('حفظ الترتيب:', sections);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* الهيدر */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة المحتوى</h1>
          <p className="text-gray-500 mt-1">رتب أقسام بروفايلك بالسحب والإفلات</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
            saved 
              ? 'bg-green-500 text-white' 
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
          }`}
        >
          {saved ? (
            <>
              ✅ تم الحفظ
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              حفظ الترتيب
            </>
          )}
        </button>
      </div>

      {/* إضافة قسم جديد */}
      <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 text-center">➕ إضافة قسم جديد</h3>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => addSection('text')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium"
          >
            <Type className="w-4 h-4" />
            نص
          </button>
          <button
            onClick={() => addSection('link')}
            className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors font-medium"
          >
            <Link className="w-4 h-4" />
            رابط
          </button>
          <button
            onClick={() => addSection('youtube')}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors font-medium"
          >
            <Youtube className="w-4 h-4" />
            يوتيوب
          </button>
          <button
            onClick={() => addSection('image')}
            className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors font-medium"
          >
            <ImageIcon className="w-4 h-4" />
            صورة
          </button>
        </div>
      </div>

      {/* قائمة الأقسام القابلة للسحب */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={sections.map(s => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {sections.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                <p className="text-gray-400 text-lg">ما فيش أقسام لسه</p>
                <p className="text-gray-400 text-sm mt-1">اضغط على زرار فوق عشان تضيف قسم</p>
              </div>
            ) : (
              sections.map((section) => (
                <SortableSection
                  key={section.id}
                  section={section}
                  onToggle={toggleVisibility}
                  onDelete={deleteSection}
                  onEdit={editSection}
                />
              ))
            )}
          </div>
        </SortableContext>
      </DndContext>

      {/* معلومات */}
      {sections.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-sm text-blue-700 flex items-center gap-2">
            <GripVertical className="w-4 h-4" />
            اسحب الأيقونة دي عشان تغير ترتيب الأقسام. الترتيب ده هيتعرض في صفحة البروفايل العامة.
          </p>
        </div>
      )}
    </div>
  );
}